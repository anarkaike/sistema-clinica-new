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

      <Tabs :items="tabs" v-model:value="tab">
        <div v-if="tab==='geral'" class="space-y-6">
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

        <div v-else-if="tab==='empresa'" class="space-y-6">
          <Card title="Informações da Clínica">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="text-xs text-neutral-500">Nome da Unidade</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
              <div>
                <label class="text-xs text-neutral-500">E-mail de Contato</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
              <div>
                <label class="text-xs text-neutral-500">Telefone</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
              <div>
                <label class="text-xs text-neutral-500">Fuso Horário</label>
                <select class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm"><option>São Paulo (UTC-3)</option></select>
              </div>
              <div class="md:col-span-2">
                <label class="text-xs text-neutral-500">Endereço Completo</label>
                <textarea class="mt-1 w-full h-24 rounded-md border border-neutral-300 px-3 text-sm"></textarea>
              </div>
            </div>
          </Card>
          <Card title="Horário de Funcionamento">
            <div class="flex items-center gap-2 mb-2">
              <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm">Repetir horários</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div v-for="d in days" :key="d" class="rounded-md border border-neutral-200 p-3">
                <div class="text-sm mb-2 capitalize">{{ d }}</div>
                <div class="grid grid-cols-2 gap-2">
                  <TimeField label="Abertura" />
                  <TimeField label="Fechamento" />
                </div>
                <div class="mt-2 flex items-center gap-2">
                  <span class="text-sm text-neutral-600">Fechado</span>
                  <ToggleSwitch v-model="closed[d]" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div v-else-if="tab==='notificacoes'" class="space-y-6">
          <Card title="Preferências de Notificação">
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm">Alertas por E-mail</div>
                  <div class="text-xs text-neutral-500">Receba notificações importantes por e-mail</div>
                </div>
                <ToggleSwitch v-model="prefs.email" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm">Alertas por Mensagem</div>
                  <div class="text-xs text-neutral-500">Receba notificações urgentes pelo WhatsApp</div>
                </div>
                <ToggleSwitch v-model="prefs.whatsapp" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm">Lembretes de Agendamento</div>
                  <div class="text-xs text-neutral-500">Envie lembretes automáticos para pacientes</div>
                </div>
                <ToggleSwitch v-model="prefs.reminders" />
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm">E-mails de Marketing</div>
                  <div class="text-xs text-neutral-500">Receba dicas e novidades sobre estética</div>
                </div>
                <ToggleSwitch v-model="prefs.marketing" />
              </div>
            </div>
          </Card>
        </div>
      </Tabs>
    </div>
  </AppShell>
</template>

<script setup>
import { ref } from 'vue'
import AppShell from '../../components/layout/AppShell.vue'
import Card from '../../components/ui/Card.vue'
import Tabs from '../../components/ui/Tabs.vue'
import ColorField from '../../components/ui/ColorField.vue'
import UploadBox from '../../components/ui/UploadBox.vue'
import ToggleSwitch from '../../components/ui/ToggleSwitch.vue'
import TimeField from '../../components/ui/TimeField.vue'

const tabs = [
  { label: 'Geral', value: 'geral' },
  { label: 'Empresa', value: 'empresa' },
  { label: 'Notificações', value: 'notificacoes' },
  { label: 'Categoria de Procedimentos', value: 'procedimentos' },
  { label: 'API Keys', value: 'api' },
  { label: 'Anamnesis', value: 'anamnesis' }
]
const tab = ref('geral')
const days = ['segunda','terça','quarta','quinta','sexta','sábado','domingo']
const closed = ref({})
const prefs = ref({ email: true, whatsapp: true, reminders: true, marketing: false })
</script>