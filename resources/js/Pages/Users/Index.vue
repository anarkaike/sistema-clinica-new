<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Usuários" subtitle="Gerencie o cadastro e histórico dos seus usuários">
        <template #actions>
          <CreateUpdateButton label="Novo Usuário" icon="Plus" @click="onCreateUser" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" placeholder="Buscar usuários por nome, email ou telefone..." />
          </div>
          <button class="h-11 px-3 rounded-md bg-white border border-neutral-200 shadow-sm text-sm flex items-center gap-2">
            <Filter class="w-4 h-4" />
            Filtros
          </button>
        </div>

        <ListCard :items="users" key-field="id" v-model:expandedMap="expanded">
          <template #item="{ item: u }">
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
          <template #item-actions="{ item: u }">
            <Badge variant="green">Ativo</Badge>
            <DeleteConfirmButton appearance="ghost" label="Excluir" icon="LucideTrash2" tooltip="Excluir usuário" />
            <EditButton appearance="ghost" label="Editar" icon="LucideEdit" tooltip="Editar usuário" />
            <GlobalButton appearance="ghost" @click="onCreateUser" label="Enviar Convite" icon="LucideSend" tooltip="Enviar convite ao usuário para criar a própria senha" />
          </template>
          <template #item-expanded="{ item: u }">
            <div class="text-sm text-neutral-700">
              <div class="grid grid-cols-2 gap-3">
                <div class="flex items-center gap-2"><Mail class="w-4 h-4" /> {{ u.email }}</div>
                <div class="flex items-center gap-2"><Phone class="w-4 h-4" /> {{ u.phone }}</div>
              </div>
            </div>
          </template>
        </ListCard>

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
          <Pagination v-model:page="page" :pages="pages" :pageSize="pageSize" />
        </div>
      </Card>

    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListCard from '@components/lists/ListCard.vue'
import Badge from '@components/ui/Badge.vue'
import Pagination from '@components/ui/Pagination.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import DeleteConfirmButton from '@components/ui/buttons/DeleteConfirmButton.vue'
import EditButton from '@components/ui/buttons/EditButton.vue'
import Card from '@components/ui/Card.vue'

import { ref } from 'vue'
import { Search, Mail, Phone, Filter } from 'lucide-vue-next'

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
