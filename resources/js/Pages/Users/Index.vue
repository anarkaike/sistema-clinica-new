<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">Usuários</h1>
        <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">+ Novo Usuário</button>
      </div>

      <div class="flex items-center gap-2">
        <input class="flex-1 h-10 rounded-full bg-neutral-100 px-4 text-sm" placeholder="Buscar usuários por nome, email ou telefone..." />
        <button class="h-10 px-3 rounded-md bg-neutral-100 text-sm">Filtros</button>
      </div>

      <Card>
        <div class="flex items-start gap-3">
          <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center">DA</div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <div class="font-medium">Demo Admin</div>
              <span class="text-xs rounded bg-neutral-100 px-2 py-0.5">Admin</span>
            </div>
            <div class="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-neutral-600 mt-2">
              <div>CPF <span class="text-neutral-800">123.456.789-00</span></div>
              <div>Data de Nascimento <span class="text-neutral-800">15/03/1985</span></div>
              <div>Email <span class="text-neutral-800">demo-admin@demo.clinic</span></div>
              <div>Telefone <span class="text-neutral-800">(31) 98888-1000</span></div>
              <div>Perfil <span class="text-neutral-800">Admin</span></div>
            </div>
          </div>
          <div class="flex flex-col gap-2 items-end">
            <div class="flex items-center gap-2">
              <button class="h-8 px-2 rounded-md bg-neutral-100 text-sm">Enviar Convite</button>
              <span class="text-xs rounded bg-green-100 text-green-700 px-2 py-0.5">Ativo</span>
            </div>
            <div class="flex items-center gap-2">
              <button class="text-sm text-red-600">Excluir</button>
              <button class="text-sm">Editar</button>
              <button class="text-sm">Ver</button>
            </div>
          </div>
        </div>
      </Card>

      <div class="flex items-center justify-between text-sm text-neutral-600">
        <div>Página 1 de 13 · Itens por página: 5</div>
        <div class="flex items-center gap-2">
          <button class="px-2 py-1 rounded bg-neutral-100">1</button>
          <button class="px-2 py-1 rounded">2</button>
          <button class="px-2 py-1 rounded">...</button>
          <button class="px-2 py-1 rounded">13</button>
        </div>
      </div>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '../../components/layout/AppShell.vue'
import Card from '../../components/ui/Card.vue'
</script>