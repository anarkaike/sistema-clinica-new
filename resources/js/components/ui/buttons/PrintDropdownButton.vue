<template>
  <div>
    <DropdownButton
      :label="label"
      :icon="icon"
      :variant="variant"
      :buttons="printButtons"
      class="ctn-print-dropdown-button"
    />
    <ExportPreviewModal 
      v-model:open="showPreview" 
      :entityKey="entityKey" 
      :businessId="businessId"
      :entityData="editingEntity"
    />
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import DropdownButton from './DropdownButton.vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useAuthStore } from '@stores/auth'
import { useEditingEntity } from '@/composables/useEditingEntity'
import ExportPreviewModal from '@/components/export/ExportPreviewModal.vue'
import { useExport } from '@/composables/useExport'

// Keeps HEAD's useful imports if needed, but master seems to have refactored heavily.
// Checking if we need useStackedModal from HEAD... it was used for UserPreviewModal
// which seems to have been replaced/complemented by ExportPreviewModal.
// We will keep useStackedModal just in case, but prefer master's structure.
import { useStackedModal } from '@/composables/useStackedModal'
import html2canvas from 'html2canvas'
// UserPreviewModal seems less generic than ExportPreviewModal, so we trust Master's direction here,
// but we keep the import if logic demands it, though we will likely use showPreview from master.

const { t } = useI18n()
const authStore = useAuthStore()
const { editingEntity } = useEditingEntity()
const { downloadExport } = useExport()
const { openModal } = useStackedModal()

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: 'Printer' },
  variant: { type: String, default: 'secondary' },
  entityKey: { type: String, default: 'user' }
})

const showPreview = ref(false)
const businessId = computed(() => authStore.user?.business_id || 0)

const printButtons = computed(() => [
  {
    label: t('common.preview', 'Pré-Visualizar'),
    icon: 'Eye',
    onClick: () => {
      // Merging: Prefer master's showPreview boolean, but keep logging if useful
      logger.log('Pré-visualizar impressão!')
      showPreview.value = true
    }
  },
  {
    label: t('common.export.pdf_a4', 'Imprimir A4'),
    icon: 'Printer',
    onClick: () => {
      downloadExport(props.entityKey, 'pdf_a4', businessId.value, editingEntity.value)
    }
  },
  {
    label: t('common.export.pdf_ticket', 'Imprimir Ticket'),
    icon: 'Printer',
    onClick: () => {
      downloadExport(props.entityKey, 'pdf_ticket', businessId.value, editingEntity.value)
    }
  },
  {
    label: t('common.export.image', 'Baixar Imagem'),
    icon: 'Download',
    onClick: () => {
      downloadExport(props.entityKey, 'image_png', businessId.value, editingEntity.value)
    }
  }
])

// Funções de impressão e download
const handlePrintPreview = () => {
  // Extrair dados do formulário
  const formData = extractFormDataForPreview()

  if (!formData) {
    logger.error('Dados do formulário não encontrados')
    return
  }

  logger.log('Abrindo modal de pré-visualização com dados:', formData)

  // Abrir modal de pré-visualização
  openModal({
    component: UserPreviewModal,
    props: {
      userData: formData
    },
    title: 'Pré-visualização de Usuário',
    subtitle: 'Visualização dos dados antes de imprimir',
    icon: 'Eye',
    size: 'lg',
    variant: 'modal'
  })
}

const handlePrintA4 = () => {
  // Impressão direta em formato A4
  const printContent = document.querySelector('.ctn-user-form')
  if (!printContent) {
    logger.error('Conteúdo para impressão não encontrado')
    return
  }

  const printStyles = `
    <style>
      body { font-family: Arial, sans-serif; margin: 20px; }
      .print-header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
      .print-footer { position: fixed; bottom: 0; left: 0; right: 0; text-align: center; font-size: 12px; color: #666; }
      /* Resetar alguns estilos do form para impressão */
      input, select, textarea { border: 1px solid #ccc; padding: 5px; width: 100%; box-sizing: border-box; }
      .ant-select-selector { border: 1px solid #ccc !important; }
    </style>
  `

  const contentToPrint = `
    ${printStyles}
    <div class="print-header">
      <h1>Dados do Usuário</h1>
      <p>Formato A4</p>
    </div>
    <div class="print-content">
      ${printContent.innerHTML}
    </div>
    <div class="print-footer">
      <p>Sistema Clínica - ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}</p>
    </div>
  `

  printInIframe(contentToPrint)
}

const handlePrintTicket = () => {
  // Impressão em formato ticket (menor, mais compacto)
  const printContent = document.querySelector('.ctn-user-form')
  if (!printContent) {
    logger.error('Conteúdo para impressão não encontrado')
    return
  }

  const printStyles = `
    <style>
      body { font-family: monospace; margin: 5px; font-size: 10px; width: 80mm; }
      .ticket-header { text-align: center; border-bottom: 1px dashed #000; padding-bottom: 5px; margin-bottom: 10px; }
      .ticket-content { margin: 10px 0; }
      .ticket-footer { border-top: 1px dashed #000; padding-top: 5px; text-align: center; font-size: 8px; }
      .field-row { margin: 2px 0; }
      .field-label { font-weight: bold; }
    </style>
  `

  // Extrair dados do formulário de forma mais compacta
  const formData = extractFormData(printContent)

  const contentToPrint = `
    ${printStyles}
    <div class="ticket-header">
      <h3>SISTEMA CLÍNICA</h3>
      <p>Dados do Usuário</p>
    </div>
    <div class="ticket-content">
      ${formData}
    </div>
    <div class="ticket-footer">
      <p>${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}</p>
      <p>Obrigado!</p>
    </div>
  `

  printInIframe(contentToPrint)
}

const printInIframe = (content: string) => {
  // Criar iframe invisível para impressão
  const iframe = document.createElement('iframe')
  iframe.style.position = 'fixed'
  iframe.style.top = '-9999px'
  iframe.style.left = '-9999px'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = 'none'
  document.body.appendChild(iframe)

  const doc = iframe.contentWindow?.document
  if (doc) {
    doc.open()
    doc.write(content)
    doc.close()

    // Aguardar carregamento (recursos, estilos)
    iframe.onload = () => {
      // Pequeno delay para garantir renderização
      setTimeout(() => {
        iframe.contentWindow?.focus()
        iframe.contentWindow?.print()
        // Remover iframe após impressão (ou cancelamento)
        // Timeout maior para dar tempo do dialog de impressão abrir
        setTimeout(() => {
          document.body.removeChild(iframe)
        }, 1000)
      }, 500)
    }
  }
}

const handleDownloadImage = () => {
  // Capturar screenshot do formulário e baixar como imagem
  const element = document.querySelector('.ctn-user-form')
  if (!element) {
    logger.error('Elemento para captura não encontrado')
    return
  }

  // Usar html2canvas para capturar o elemento
  html2canvas(element, {
    backgroundColor: '#ffffff',
    scale: 2, // Melhor qualidade
    useCORS: true,
    allowTaint: true
  }).then(canvas => {
    const link = document.createElement('a')
    link.download = `usuario-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    logger.log('Imagem baixada com sucesso!')
  }).catch(error => {
    logger.error('Erro ao capturar imagem:', error)
    // Fallback: método alternativo
    downloadAsImageFallback()
  })
}

const downloadAsImageFallback = () => {
  // Método alternativo: criar imagem de texto
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  canvas.width = 800
  canvas.height = 600

  // Fundo branco
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Título
  ctx.fillStyle = '#000000'
  ctx.font = 'bold 24px Arial'
  ctx.fillText('Dados do Usuário', 50, 50)

  // Data
  ctx.font = '14px Arial'
  ctx.fillText(new Date().toLocaleDateString('pt-BR'), 50, 80)

  // Extrair e desenhar dados do formulário
  const formData = extractFormDataAsText()
  ctx.font = '16px Arial'
  let yPosition = 120
  formData.split('\n').forEach(line => {
    if (line.trim()) {
      ctx.fillText(line, 50, yPosition)
      yPosition += 25
    }
  })

  // Download
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = `usuario-${Date.now()}.png`
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  })
}

const extractFormData = (element) => {
  // Extrair dados do formulário de forma estruturada
  const inputs = element.querySelectorAll('input, select, textarea')
  let formData = ''

  inputs.forEach(input => {
    // Tentar encontrar label associada
    let label = ''

    // 1. Procurar label com 'for' correspondente
    const labelFor = document.querySelector(`label[for="${input.id}"]`)
    if (labelFor) {
      label = labelFor.textContent?.trim()
    }

    // 2. Procurar label dentro do container pai
    if (!label) {
      const containerLabel = input.closest('.form-field, .ant-form-item, .field-group')?.querySelector('label')
      if (containerLabel) {
        label = containerLabel.textContent?.trim()
      }
    }

    // 3. Usar placeholder ou name como fallback
    if (!label) {
      label = input.placeholder?.trim() || input.name?.replace(/_/g, ' ') || input.id?.replace(/-/g, ' ') || 'Campo'
    }

    const value = input.value || input.textContent || 'N/A'

    // Pular campos vazios ou senhas
    if (label && value && value !== 'N/A' && input.type !== 'password') {
      formData += `<div class="field-row" style="margin: 8px 0; font-family: monospace;">
        <span class="field-label" style="font-weight: bold; color: #333;">${label}:</span>
        <span style="color: #666; margin-left: 10px;">${value}</span>
      </div>`
    }
  })

  // Adicionar informações de status se disponíveis
  const statusElement = element.querySelector('.text-green-500, .text-red-500, [class*="status"]')
  if (statusElement) {
    const statusText = statusElement.textContent?.trim()
    if (statusText) {
      formData += `<div class="field-row" style="margin: 8px 0; font-family: monospace;">
        <span class="field-label" style="font-weight: bold; color: #333;">Status:</span>
        <span style="color: #666; margin-left: 10px;">${statusText}</span>
      </div>`
    }
  }

  return formData || '<p style="color: #999; font-style: italic;">Nenhum dado encontrado</p>'
}

const extractFormDataAsText = () => {
  // Extrair dados como texto puro para o fallback
  const element = document.querySelector('.ctn-user-form')
  if (!element) return 'Dados não encontrados'

  const inputs = element.querySelectorAll('input, select, textarea')
  let textData = ''

  inputs.forEach(input => {
    // Mesma lógica de extração de labels
    let label = ''

    const labelFor = document.querySelector(`label[for="${input.id}"]`)
    if (labelFor) {
      label = labelFor.textContent?.trim()
    }

    if (!label) {
      const containerLabel = input.closest('.form-field, .ant-form-item, .field-group')?.querySelector('label')
      if (containerLabel) {
        label = containerLabel.textContent?.trim()
      }
    }

    if (!label) {
      label = input.placeholder?.trim() || input.name?.replace(/_/g, ' ') || input.id?.replace(/-/g, ' ') || 'Campo'
    }

    const value = input.value || input.textContent || ''

    // Pular campos vazios ou senhas
    if (label && value && input.type !== 'password') {
      textData += `${label}: ${value}\n`
    }
  })

  // Adicionar status
  const statusElement = element.querySelector('.text-green-500, .text-red-500, [class*="status"]')
  if (statusElement) {
    const statusText = statusElement.textContent?.trim()
    if (statusText) {
      textData += `Status: ${statusText}\n`
    }
  }

  return textData || 'Nenhum dado encontrado'
}

const extractFormDataForPreview = () => {
  // Inicializar com dados da entidade em edição (fonte confiável)
  // Isso garante que o preview funcione mesmo se o scraping do DOM falhar
  const formData: any = editingEntity.value ? { ...editingEntity.value } : {}
  
  // Extrair dados do formulário como objeto para o preview (fonte visual atualizada)
  // Isso captura alterações não salvas que o usuário digitou
  const element = document.querySelector('.ctn-user-form')
  
  if (element) {
    // Extrair dados dos inputs
    const inputs = element.querySelectorAll('input, select, textarea')
    inputs.forEach(input => {
      if ((input as HTMLInputElement).type === 'password') return // Pular senhas

      let fieldName = input.id || (input as HTMLInputElement).name || ''
      let value = (input as HTMLInputElement).value || input.textContent || ''

      // Mapear nomes de campos para nomes amigáveis e compatíveis com UserPreviewModal
      const fieldMapping: Record<string, string> = {
        'full_name': 'full_name',
        'email': 'email',
        'phone': 'phone',
        'cpf': 'cpf',
        'role': 'role',
        'status': 'is_active',
        'birth_date': 'birth_date',
        'avatar_url': 'avatar_url',
        // IDs comuns do Ant Design ou formulários
        'basic_full_name': 'full_name',
        'basic_email': 'email',
        'basic_phone': 'phone',
        'basic_cpf': 'cpf',
        'basic_role': 'role',
        'basic_status': 'is_active'
      }

      const mappedField = fieldMapping[fieldName]
      if (mappedField && value) {
        // Converter valores específicos
        if (mappedField === 'is_active') {
           // Se for select, o value geralmente é '1' ou '0' ou 'true'/'false'
           formData[mappedField] = value === '1' || value === 'true' || value === 'ativo'
        } else {
           formData[mappedField] = value
        }
      }
    })

    // Extrair status do elemento visual (fallback para status)
    const statusElement = element.querySelector('.text-green-500, .text-red-500, [class*="status"]')
    if (statusElement) {
      const statusText = statusElement.textContent?.trim()
      if (statusText) {
        formData.is_active = statusText.toLowerCase().includes('ativo')
      }
    }

    // Extrair avatar se existir
    const avatarElement = element.querySelector('img[src*="avatar"], img[src*="profile"]')
    if (avatarElement) {
      formData.avatar_url = (avatarElement as HTMLImageElement).src
    }
  } else {
    logger.warn('Formulário (.ctn-user-form) não encontrado no DOM. Usando apenas dados da entidade.')
  }

  // Se formData estiver vazio, retorna null
  if (Object.keys(formData).length === 0) return null

  return formData
}
</script>
