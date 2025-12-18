<template>
  <Card :title="t('components.modals.title')" :subtitle="t('components.modals.subtitle')" headerIcon="Window">
    <div class="flex flex-wrap gap-3">
      <GlobalButton color="blue" appearance="solid" icon="Plus" :label="t('components.modals.newUserModal')" @click="openModalSlot = true" />
      <GlobalButton color="violet" appearance="solid" icon="Plus" :label="t('components.modals.newUserDrawer')" @click="openDrawerSlot = true" />
      <GlobalButton color="green" appearance="solid" icon="Sparkles" :label="t('components.modals.openViaApi')" @click="openViaApi" />
    </div>

    <AppModal v-model:open="openModalSlot" :title="t('components.modals.newUser')" :subtitle="t('components.modals.quickRegister')" icon="UserPlus" size="md">
      <a-form layout="vertical" class="space-y-3">
        <a-form-item :label="t('components.form.name')">
          <a-input v-model:value="form1.name" :placeholder="t('components.form.yourName')" />
        </a-form-item>
        <a-form-item :label="t('components.form.email')">
          <a-input v-model:value="form1.email" :placeholder="t('components.form.emailPlaceholder')" />
        </a-form-item>
      </a-form>
      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <a-button @click="openModalSlot = false">{{ t('common.cancel') }}</a-button>
          <a-button type="primary" @click="saveForm1">{{ t('common.save') }}</a-button>
        </div>
      </template>
      <template #actions>
        <a-tag color="blue">{{ t('components.modals.formDemo') }}</a-tag>
      </template>
    </AppModal>

    <AppModal v-model:open="openDrawerSlot" variant="drawer" placement="right" :title="t('components.modals.newUser')" :subtitle="t('components.modals.quickRegister')" icon="UserPlus" size="lg">
      <a-form layout="vertical" class="space-y-3">
        <a-form-item :label="t('components.form.name')">
          <a-input v-model:value="form2.name" :placeholder="t('components.form.yourName')" />
        </a-form-item>
        <a-form-item :label="t('components.form.email')">
          <a-input v-model:value="form2.email" :placeholder="t('components.form.emailPlaceholder')" />
        </a-form-item>
      </a-form>
      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <a-button @click="openDrawerSlot = false">{{ t('common.cancel') }}</a-button>
          <a-button type="primary" @click="saveForm2">{{ t('common.save') }}</a-button>
        </div>
      </template>
      <template #actions>
        <a-tag color="purple">{{ t('components.modals.drawerDemo') }}</a-tag>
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
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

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
        h('div', [ h('label', { class: 'text-sm block mb-1' }, t('components.form.name')), h(Input, { value: f.value.name, 'onUpdate:value': (val) => f.value.name = val, placeholder: t('components.form.yourName') }) ]),
        h('div', [ h('label', { class: 'text-sm block mb-1' }, t('components.form.email')), h(Input, { value: f.value.email, 'onUpdate:value': (val) => f.value.email = val, placeholder: t('components.form.emailPlaceholder') }) ]),
      ])
    )
  }
}

const appContext = getCurrentInstance()?.appContext || null

async function openViaApi(){
  await openModal({
    component: InlineForm,
    modalProps: { title: t('components.modals.newUser'), subtitle: t('components.modals.programmaticApi'), icon: 'UserPlus', size: 'md' },
    slots: {
      footer: ({ close, ok }) => h('div', { class: 'flex justify-end gap-2 w-full' }, [
        h(Button, { onClick: close }, { default: () => t('common.cancel') }),
        h(Button, { type: 'primary', onClick: () => ok() }, { default: () => t('common.save') })
      ]),
      actions: () => h(Tag, { color: 'green' }, { default: () => t('components.modals.api') })
    },
    appContext
  })
}
</script>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
