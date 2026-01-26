<template>
  <div class="preview-container">
    <!-- Header do Preview -->
    <div class="preview-header text-center mb-6 pb-4 border-b border-gray-200">
      <div class="flex items-center justify-center mb-2">
        <UserOutlined class="text-2xl text-blue-500 mr-2" />
        <h2 class="text-xl font-bold text-gray-800">Dados do Usuário</h2>
      </div>
      <p class="text-sm text-gray-600">Pré-visualização antes de imprimir</p>
      <div class="text-xs text-gray-500 mt-2">
        {{ new Date().toLocaleDateString('pt-BR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) }}
      </div>
    </div>

    <!-- Conteúdo do Preview -->
    <div class="preview-content space-y-4">
      <!-- Foto e Informações Básicas -->
      <div class="user-basic-info">
        <div class="flex items-center space-x-4 mb-4">
          <div class="avatar-preview">
            <img
              v-if="userData.avatar_url"
              :src="userData.avatar_url"
              :alt="userData.full_name"
              class="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
            <div v-else class="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
              <UserOutlined class="text-3xl text-gray-400" />
            </div>
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-800">{{ userData.full_name || 'Não informado' }}</h3>
            <div class="flex items-center space-x-2 mt-1">
              <span
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                :class="userData.is_active !== false ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
              >
                <CheckCircleOutlined v-if="userData.is_active !== false" class="w-3 h-3 mr-1" />
                <PauseCircleOutlined v-else class="w-3 h-3 mr-1" />
                {{ userData.is_active !== false ? 'Ativo' : 'Inativo' }}
              </span>
              <span class="text-sm text-gray-500">{{ roleLabel }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Informações de Contato -->
      <div class="contact-info bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-700 mb-3 flex items-center">
          <MailOutlined class="mr-2 text-blue-500" />
          Informações de Contato
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="info-item">
            <span class="text-sm font-medium text-gray-600">E-mail:</span>
            <p class="text-gray-800 break-all">{{ userData.email || 'Não informado' }}</p>
          </div>
          <div class="info-item">
            <span class="text-sm font-medium text-gray-600">Telefone:</span>
            <p class="text-gray-800">{{ userData.phone || 'Não informado' }}</p>
          </div>
        </div>
      </div>

      <!-- Informações Pessoais -->
      <div class="personal-info bg-blue-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-700 mb-3 flex items-center">
          <IdcardOutlined class="mr-2 text-blue-500" />
          Informações Pessoais
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="info-item">
            <span class="text-sm font-medium text-gray-600">CPF:</span>
            <p class="text-gray-800">{{ userData.cpf || 'Não informado' }}</p>
          </div>
          <div class="info-item">
            <span class="text-sm font-medium text-gray-600">Data de Nascimento:</span>
            <p class="text-gray-800">{{ formatDate(userData.birth_date) }}</p>
          </div>
        </div>
      </div>

      <!-- Informações de Sistema -->
      <div class="system-info bg-gray-50 p-4 rounded-lg">
        <h4 class="font-semibold text-gray-700 mb-3 flex items-center">
          <SettingOutlined class="mr-2 text-blue-500" />
          Informações de Sistema
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="info-item">
            <span class="text-sm font-medium text-gray-600">Perfil de Acesso:</span>
            <p class="text-gray-800">{{ roleLabel }}</p>
          </div>
          <div class="info-item">
            <span class="text-sm font-medium text-gray-600">Status:</span>
            <p class="text-gray-800">{{ userData.is_active !== false ? 'Ativo' : 'Inativo' }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Rodapé -->
    <div class="preview-footer mt-6 pt-4 border-t border-gray-200 text-center">
      <p class="text-xs text-gray-500">
        Sistema Clínica - Gerado em {{ new Date().toLocaleString('pt-BR') }}
      </p>
      <div class="mt-4 flex justify-center space-x-3">
        <button
          @click="handlePrint"
          class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
        >
          <PrinterOutlined />
          <span>Imprimir</span>
        </button>
        <button
          @click="$emit('close')"
          class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Fechar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  UserOutlined,
  MailOutlined,
  CheckCircleOutlined,
  PauseCircleOutlined,
  IdcardOutlined,
  SettingOutlined,
  PrinterOutlined
} from '@ant-design/icons-vue'
import { useRoleOptions } from '@/modules/roles/data/options'
import { useListRoles } from '@/modules/roles/data/queries'
import { useAuthStore } from '@stores/auth'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'

const { t } = useI18n()

const props = defineProps<{
  userData: any
}>()

const emit = defineEmits<{
  close: []
}>()

// Função de impressão
const handlePrint = () => {
  window.print()
}

// Busca label do role (mesma lógica do UserMainLine)
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const rolesParams = computed(() => ({
  search: '',
  page: 1,
  per_page: 100,
  filters: {}
}))
const rolesQuery = useListRoles(businessId.value || 1, rolesParams)
const { options: roleOptionsCatalog } = useRoleOptions()

const roleLabel = computed(() => {
  if (!props.userData?.role) return 'Não informado'

  // Tenta buscar do catálogo
  const opts = roleOptionsCatalog.value
  let role = Array.isArray(opts) ? opts.find((r: any) => r.value === props.userData.role || r.id === props.userData.role) : null

  // Se não encontrar, tenta buscar da query
  if (!role) {
    const queryData = rolesQuery.data?.value
    const queryRows = queryData?.rows || []
    if (Array.isArray(queryRows)) {
      role = queryRows.find((r: any) => r.slug === props.userData.role || r.id === props.userData.role || r.role_id === props.userData.role)
    }
  }

  // Se for objeto role direto
  if (!role && typeof props.userData.role === 'object') {
    return props.userData.role.role_name || props.userData.role.label || 'Não informado'
  }

  return role?.label || (role as any)?.role_name || 'Não informado'
})

const formatDate = (dateString: string | null) => {
  if (!dateString) return 'Não informado'

  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  } catch {
    return 'Data inválida'
  }
}
</script>

<style scoped>
.preview-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

@media print {
  .preview-container {
    box-shadow: none;
    border: none;
    margin: 0;
    padding: 0;
  }

  .preview-header {
    page-break-after: avoid;
  }

  .contact-info,
  .personal-info,
  .system-info {
    page-break-inside: avoid;
  }
}
</style>
