<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">Usuários</h1>
          <p class="text-sm text-neutral-600">Gerencie o cadastro e histórico dos seus usuários</p>
        </div>
        <button class="h-9 px-4 rounded-full bg-violet-600 hover:bg-violet-500 shadow-sm text-white text-sm flex items-center gap-2">
          <Plus class="w-4 h-4" />
          Novo Usuário
        </button>
      </div>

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
        <Card v-for="u in users" :key="u.id">
          <div class="flex items-start gap-3">
            <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center">{{ u.initials }}</div>
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <div class="font-medium">{{ u.name }}</div>
                <Badge variant="outline">{{ u.role }}</Badge>
              </div>
              <div class="grid grid-cols-1 gap-y-1 text-sm text-neutral-600 mt-2">
                <div class="flex items-center gap-2"><Mail class="w-4 h-4" /> <span class="text-neutral-800">{{ u.email }}</span></div>
                <div class="flex items-center gap-2"><Phone class="w-4 h-4" /> <span class="text-neutral-800">{{ u.phone }}</span></div>
              </div>
            </div>
            <div class="flex flex-col items-end space-y-2 pr-1">
              <div class="flex items-center gap-4">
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
              </div>
              <div class="flex items-center gap-4 justify-end">
                <button class="text-sm text-neutral-900 hover:text-neutral-950 font-medium flex items-center gap-1">
                  <Eye class="w-4 h-4" />
                  Ver
                </button>
                <button class="text-sm text-neutral-900 hover:text-neutral-950 font-medium flex items-center gap-1">
                  <ChevronUp class="w-4 h-4" />
                  Recolher
                </button>
              </div>
            </div>
          </div>
        </Card>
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
import Card from '../../components/ui/Card.vue'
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
</script>