<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">Configurações</h1>
          <div class="text-neutral-500 text-sm">Gerencie as configurações da sua clínica</div>
        </div>
        <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">Salvar Alterações</button>
      </div>

      <Card>
        <template #default>
          <div class="flex gap-6">
            <div class="w-48">
              <div class="space-y-1">
                <button class="w-full text-left px-3 py-2 rounded bg-neutral-100">Geral</button>
                <button class="w-full text-left px-3 py-2 rounded hover:bg-neutral-100">Empresa</button>
                <button class="w-full text-left px-3 py-2 rounded hover:bg-neutral-100">Notificações</button>
                <button class="w-full text-left px-3 py-2 rounded hover:bg-neutral-100">Categoria de Procedimentos</button>
                <button class="w-full text-left px-3 py-2 rounded hover:bg-neutral-100">API Keys</button>
                <button class="w-full text-left px-3 py-2 rounded hover:bg-neutral-100">Anamnesis</button>
              </div>
            </div>
            <div class="flex-1 space-y-6">
              <Card title="Identidade da Clínica">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs text-neutral-500">Razão Social</label>
                    <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
                  </div>
                </div>
              </Card>
              <Card title="Cores da Marca">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <ColorField label="Cor de Marca" />
                  <ColorField label="Cor Primária" />
                  <ColorField label="Cor Secundária" />
                  <ColorField label="Cor para Destaque" />
                  <ColorField label="Cor Geral para Textos" />
                  <ColorField label="Cor Suave para Textos" />
                </div>
              </Card>
              <Card title="Imagens da Marca">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <UploadBox label="Logotipo" />
                  <UploadBox label="Fundo da Tela de Login" />
                </div>
              </Card>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '../../components/layout/AppShell.vue'
import Card from '../../components/ui/Card.vue'
import ColorField from '../../components/ui/ColorField.vue'
import UploadBox from '../../components/ui/UploadBox.vue'
</script>