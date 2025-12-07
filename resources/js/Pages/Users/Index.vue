<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Usuários" subtitle="Gerencie o cadastro e histórico dos seus usuários">
        <template #actions>
          <PrimaryButton label="Novo Usuário" icon="Plus" @click="onCreateUser" />
        </template>
      </PageHeader>

      <div class="flex items-center gap-2">
        <div class="flex-1 h-11 rounded-full bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
          <Search class="w-4 h-4 text-neutral-500" />
          <input class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" placeholder="Buscar usuários por nome, email ou telefone..." />
        </div>
        <button class="h-11 px-3 rounded-md bg-white border border-neutral-200 shadow-sm text-sm flex items-center gap-2">
          <Filter class="w-4 h-4" />
          Filtros
        </button>
      </div>

      <div class="space-y-2.5">
        <ListCardItem v-for="u in users" :key="u.id" :expanded="!!expanded[u.id]" @update:expanded="val => expanded[u.id]=val">
          <template #default>
            <div class="flex items-center gap-3">
              <div class="flex items-center justify-center">
                <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300">
                  {{ u.initials }}
                </div>
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <div class="font-bold">{{ u.name }}</div>
                  <Badge variant="outline">{{ u.role }}</Badge>
                </div>
                <div class="grid grid-cols-1 text-sm text-neutral-600 mt-1">
                  <div class="flex items-center gap-5 text-sm text-neutral-600">
                    <span class="flex items-center gap-1"><Mail class="w-3 h-3" />{{ u.email }}</span>
                    <span class="flex items-center gap-1"><Phone class="w-3 h-3" />{{ u.phone }}</span>
                  </div>
                </div>
              </div>
            </div>
          </template>
          <template #actions>
            <GlobalButton variant="primary" size="small" @click="onCreateUser">
              Novo Usuário
            </GlobalButton>
            <button v-if="u.invite" class="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              <Send class="w-4 h-4" />
              Enviar Convite
            </button>
            <Badge variant="green">Ativo</Badge>
            <button class="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1">
              <Trash2 class="w-4 h-4" />
              Excluir
            </button>
            <button class="text-sm text-neutral-900 hover:text-neutral-950 font-medium flex items-center gap-1">
              <Edit class="w-4 h-4" />
              Editar
            </button>
          </template>
          <template #expanded>
            <div class="text-sm text-neutral-700">
              <div class="grid grid-cols-2 gap-3">
                <div class="flex items-center gap-2"><Mail class="w-4 h-4" /> {{ u.email }}</div>
                <div class="flex items-center gap-2"><Phone class="w-4 h-4" /> {{ u.phone }}</div>
              </div>
            </div>
          </template>
        </ListCardItem>
      </div>

      <div class="flex items-center justify-between text-sm text-neutral-600">
        <div class="flex items-center gap-2">
          <span>Página {{ page }} de {{ pages }}</span>
          <span>·</span>
          <span>Itens por página:</span>
          <select v-model="pageSize" class="h-8 rounded-md border border-neutral-200 bg-white px-2">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
          </select>
        </div>
        <Pagination v-model:page="page" :pages="pages" />
      </div>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '../../components/layout/AppShell.vue'
import PageHeader from '../../components/layout/PageHeader.vue'
import PrimaryButton from '../../components/ui/buttons/PrimaryButton.vue'
import GlobalButton from '../../components/ui/buttons/GlobalButton.vue'
import ReportButton from '../../components/ui/buttons/ReportButton.vue'
import Card from '../../components/ui/Card.vue'
import ListCardItem from '../../components/ui/ListCardItem.vue'
import Badge from '../../components/ui/Badge.vue'
import Pagination from '../../components/ui/Pagination.vue'
import { ref } from 'vue'
import { Search, Mail, Phone, Send, Eye, Edit, Trash2, Filter, Plus, ChevronUp } from 'lucide-vue-next'

const users = [
  { id: 1, initials: 'DA', name: 'Demo Admin', role: 'Admin', email: 'demo-admin@demo.clinic', phone: '(31) 98888-1000', invite: true },
  { id: 2, initials: 'DA', name: 'Demo Admin', role: 'Admin', email: 'demo-admin@demo.com', phone: '(31) 98888-7300' },
  { id: 3, initials: 'DF', name: 'Demo Finance', role: 'Financeiro', email: 'demo-finance@demo.clinic', phone: '(31) 98888-7000' },
  { id: 4, initials: 'DF', name: 'Demo Financeiro', role: 'Financeiro', email: 'demo.financeiro@demo.com', phone: '(31) 98888-7500', invite: true },
  { id: 5, initials: 'DR', name: 'Demo Receptionist', role: 'Recepcionista', email: 'demo-reception@demo.clinic', phone: '(31) 97777-2000' },
]
const page = ref(1)
const pages = 13
const pageSize = ref(5)
const onCreateUser = () => {}
const expanded = ref({})
</script>
