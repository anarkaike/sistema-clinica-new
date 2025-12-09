<template>
  <Card title="Modais e Drawers" subtitle="Encapsulamento global do Ant Design Vue" headerIcon="Window">
    <div class="flex flex-wrap gap-3">
      <GlobalButton color="blue" appearance="solid" icon="Plus" label="Novo Usuário (Modal)" @click="openModalSlot = true" />
      <GlobalButton color="violet" appearance="solid" icon="Plus" label="Novo Usuário (Drawer)" @click="openDrawerSlot = true" />
      <GlobalButton color="green" appearance="solid" icon="Sparkles" label="Abrir via API" @click="openViaApi" />
    </div>

    <AppModal v-model:open="openModalSlot" title="Novo Usuário" subtitle="Cadastro rápido" icon="UserPlus" size="md">
      <a-form layout="vertical" class="space-y-3">
        <a-form-item label="Nome">
          <a-input v-model:value="form1.name" placeholder="Digite o nome" />
        </a-form-item>
        <a-form-item label="E-mail">
          <a-input v-model:value="form1.email" placeholder="nome@exemplo.com" />
        </a-form-item>
      </a-form>
      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <a-button @click="openModalSlot = false">Cancelar</a-button>
          <a-button type="primary" @click="saveForm1">Salvar</a-button>
        </div>
      </template>
      <template #actions>
        <a-tag color="blue">Form demo</a-tag>
      </template>
    </AppModal>

    <AppModal v-model:open="openDrawerSlot" variant="drawer" placement="right" title="Novo Usuário" subtitle="Cadastro rápido" icon="UserPlus" size="lg">
      <a-form layout="vertical" class="space-y-3">
        <a-form-item label="Nome">
          <a-input v-model:value="form2.name" placeholder="Digite o nome" />
        </a-form-item>
        <a-form-item label="E-mail">
          <a-input v-model:value="form2.email" placeholder="nome@exemplo.com" />
        </a-form-item>
      </a-form>
      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <a-button @click="openDrawerSlot = false">Cancelar</a-button>
          <a-button type="primary" @click="saveForm2">Salvar</a-button>
        </div>
      </template>
      <template #actions>
        <a-tag color="purple">Drawer demo</a-tag>
      </template>
    </AppModal>
  </Card>
</template>

<script setup>
import { ref, h, getCurrentInstance } from 'vue'
import { Input, Button, Tag } from 'ant-design-vue'
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import AppModal from '@components/ui/AppModal.vue'
import { openModal } from '@/composables/useAppModal'

const openModalSlot = ref(false)
const openDrawerSlot = ref(false)
const form1 = ref({ name: '', email: '' })
const form2 = ref({ name: '', email: '' })

function saveForm1(){ openModalSlot.value = false }
function saveForm2(){ openDrawerSlot.value = false }

const InlineForm = {
  name: 'InlineUserForm',
  setup(){
    const f = ref({ name: '', email: '' })
    return () => (
      h('div', { class: 'space-y-3' }, [
        h('div', [ h('label', { class: 'text-sm block mb-1' }, 'Nome'), h(Input, { value: f.value.name, 'onUpdate:value': (val) => f.value.name = val, placeholder: 'Digite o nome' }) ]),
        h('div', [ h('label', { class: 'text-sm block mb-1' }, 'E-mail'), h(Input, { value: f.value.email, 'onUpdate:value': (val) => f.value.email = val, placeholder: 'nome@exemplo.com' }) ]),
      ])
    )
  }
}

const appContext = getCurrentInstance()?.appContext || null

async function openViaApi(){
  await openModal({
    component: InlineForm,
    modalProps: { title: 'Novo Usuário', subtitle: 'API programática', icon: 'UserPlus', size: 'md' },
    slots: {
      footer: ({ close, ok }) => h('div', { class: 'flex justify-end gap-2 w-full' }, [
        h(Button, { onClick: close }, { default: () => 'Cancelar' }),
        h(Button, { type: 'primary', onClick: () => ok() }, { default: () => 'Salvar' })
      ]),
      actions: () => h(Tag, { color: 'green' }, { default: () => 'API' })
    },
    appContext
  })
}
</script>
