<template>
  <Card :title="t('components.modals.variants.card.title')" :subtitle="t('components.modals.variants.card.subtitle')" headerIcon="Window">
    <div class="flex flex-wrap gap-2 mb-3">
      <GlobalButton v-for="v in variants" :key="v.key"
        :label="v.label" color="blue" appearance="soft" @click="open[v.key] = true" />
      <GlobalButton :label="t('components.modals.variants.buttons.modalApi')" color="green" appearance="solid" icon="Sparkles" @click="openApiModal" />
      <GlobalButton :label="t('components.modals.variants.buttons.drawerApi')" color="violet" appearance="solid" icon="Sparkles" @click="openApiDrawer" />
    </div>

    <div>
      <AppModal v-for="v in variants" :key="v.key" v-model:open="open[v.key]"
        :variant="v.variant" :placement="v.placement" :size="v.size"
        :title="v.title" :subtitle="v.subtitle" :icon="v.icon"
        :closable="v.closable ?? true" :maskClosable="v.maskClosable ?? true"
      >
        <div class="space-y-2">
          <p v-for="i in v.lines || 8" :key="i">{{ lorem[i % lorem.length] }}</p>
        </div>
        <template v-if="v.actions" #actions>
          <a-tag color="blue">{{ t('components.modals.variants.customFooter.actions') }}</a-tag>
        </template>
        <template v-if="v.footer === 'custom'" #footer>
          <div class="flex justify-between w-full">
            <div class="text-xs text-neutral-500">{{ t('components.modals.variants.customFooter.text') }}</div>
            <div class="flex gap-2">
              <a-button @click="open[v.key] = false">{{ t('components.modals.variants.customFooter.cancel') }}</a-button>
              <a-button type="primary" @click="open[v.key] = false">{{ t('components.modals.variants.customFooter.save') }}</a-button>
            </div>
          </div>
        </template>
        <template v-else-if="v.footer === 'none'" #footer>
          <div></div>
        </template>
      </AppModal>
    </div>

    <div class="mt-4">
      <Card :title="t('components.modals.variants.table.title')" :subtitle="t('components.modals.variants.table.subtitle')" headerIcon="Table">
        <a-table :columns="columns" :data-source="rows" size="small" :pagination="false" bordered />
      </Card>
    </div>
  </Card>
</template>

<script setup>
import { ref, getCurrentInstance, h, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import AppModal from '@components/ui/AppModal.vue'
import { openModal, openDrawer } from '@/composables/useAppModal'
import { Input, Button } from 'ant-design-vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const open = ref({})
const lorem = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.',
  'Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
  'Duis sagittis ipsum. Praesent mauris.',
  'Fusce nec tellus sed augue semper porta.',
  'Mauris massa. Vestibulum lacinia arcu eget nulla.',
  'Class aptent taciti sociosqu ad litora torquent per conubia nostra.',
  'Curabitur sodales ligula in libero.',
]

const variants = [
  { key: 'm-xs-icon', label: 'Modal XS (ícone)', variant: 'modal', size: 'xs', title: t('Commons.heading.modal_xs'), subtitle: 'Com ícone', icon: 'Info' },
  { key: 'm-sm', label: 'Modal SM', variant: 'modal', size: 'sm', title: t('Commons.heading.modal_sm'), lines: 6 },
  { key: 'm-md-sub-actions', label: 'Modal MD (sub+actions)', variant: 'modal', size: 'md', title: t('Commons.heading.md_completo'), subtitle: 'Com subtítulo', actions: true },
  { key: 'm-lg-mask-off', label: 'Modal LG mask off', variant: 'modal', size: 'lg', title: 'LG', maskClosable: false },
  { key: 'm-xl-closable-off', label: 'Modal XL closable off', variant: 'modal', size: 'xl', title: 'XL', closable: false },
  { key: 'm-full-long', label: 'Modal FULL', variant: 'modal', size: 'full', title: t('Commons.heading.tela_cheia'), lines: 20 },
  { key: 'm-md-footer-custom', label: 'Modal MD footer custom', variant: 'modal', size: 'md', title: t('Commons.heading.rodape_custom'), footer: 'custom' },
  { key: 'm-md-no-footer', label: 'Modal MD sem footer', variant: 'modal', size: 'md', title: t('Commons.heading.sem_rodape'), footer: 'none' },
  { key: 'd-right-sm-icon', label: 'Drawer Right SM', variant: 'drawer', placement: 'right', size: 'sm', title: t('Commons.heading.drawer_direita'), icon: 'LayoutPanelRight' },
  { key: 'd-left-sm', label: 'Drawer Left SM', variant: 'drawer', placement: 'left', size: 'sm', title: t('Commons.heading.drawer_esquerda') },
  { key: 'd-top-md', label: 'Drawer Top MD', variant: 'drawer', placement: 'top', size: 'md', title: t('Commons.heading.drawer_topo') },
  { key: 'd-bottom-md-mask-off', label: 'Drawer Bottom MD mask off', variant: 'drawer', placement: 'bottom', size: 'md', title: t('Commons.heading.drawer_fundo'), maskClosable: false },
  { key: 'd-right-lg-actions', label: 'Drawer Right LG (actions)', variant: 'drawer', placement: 'right', size: 'lg', title: t('Commons.heading.drawer_acoes'), actions: true },
  { key: 'm-md-subtitle-only', label: 'Modal MD (sub)', variant: 'modal', size: 'md', title: t('Commons.heading.md_sub'), subtitle: 'Apenas subtítulo' },
  { key: 'm-sm-no-icon', label: 'Modal SM (sem ícone)', variant: 'modal', size: 'sm', title: 'SM Sem Ícone' },
]

const columns = [
  { title: 'Chave', dataIndex: 'key' },
  { title: 'Tipo', dataIndex: 'variant' },
  { title: 'Size', dataIndex: 'size' },
  { title: 'Placement', dataIndex: 'placement' },
  { title: 'Título', dataIndex: 'title' },
  { title: 'Subtítulo', dataIndex: 'subtitle' },
  { title: 'Ícone', dataIndex: 'icon' },
  { title: 'Actions', dataIndex: 'actions' },
  { title: 'Footer', dataIndex: 'footer' },
  { title: 'Closable', dataIndex: 'closable' },
  { title: 'MaskClosable', dataIndex: 'maskClosable' },
]

const rows = computed(() => variants.map(v => ({
  key: v.key,
  variant: v.variant,
  size: v.size || '-',
  placement: v.placement || '-',
  title: v.title || '-',
  subtitle: v.subtitle || '-',
  icon: v.icon || '-',
  actions: v.actions ? 'sim' : 'não',
  footer: v.footer ? String(v.footer) : 'padrão',
  closable: v.closable === false ? 'não' : 'sim',
  maskClosable: v.maskClosable === false ? 'não' : 'sim',
})))

const appContext = getCurrentInstance()?.appContext || null

async function openApiModal(){
  const InlineForm = {
    name: 'InlineApiForm',
    setup(){
      const f = ref('')
      return () => h('div', { class: 'space-y-3' }, [
        h('label', { class: 'text-sm block mb-1' }, 'Digite algo'),
        h(Input, { value: f.value, 'onUpdate:value': val => f.value = val, placeholder: 'Texto' })
      ])
    }
  }
  await openModal({
    component: InlineForm,
    modalProps: { title: t('Commons.heading.modal_api'), subtitle: 'Aberto via composable', icon: 'Sparkles', size: 'md' },
    slots: {
      footer: ({ close }) => h('div', { class: 'flex justify-end gap-2 w-full' }, [
        h(Button, { onClick: close }, { default: () => 'Fechar' })
      ])
    },
    appContext
  })
}

async function openApiDrawer(){
  const InlineForm = {
    name: 'InlineApiDrawer',
    setup(){
      const f = ref('')
      return () => h('div', { class: 'space-y-3' }, [
        h('label', { class: 'text-sm block mb-1' }, 'Conteúdo'),
        h(Input, { value: f.value, 'onUpdate:value': val => f.value = val, placeholder: 'Texto' })
      ])
    }
  }
  await openDrawer({
    component: InlineForm,
    modalProps: { title: t('Commons.heading.drawer_api'), subtitle: 'Direita', icon: 'Sparkles', size: 'md', placement: 'right' },
    slots: {
      footer: ({ close }) => h('div', { class: 'flex justify-end gap-2 w-full' }, [
        h(Button, { onClick: close }, { default: () => 'Fechar' })
      ])
    },
    appContext
  })
}
</script>
