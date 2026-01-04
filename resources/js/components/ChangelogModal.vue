<template>
  <div class="changelog-modal">
    <div v-if="loading" class="flex items-center justify-center py-8">
      <LoadingOutlined class="w-6 h-6 text-neutral-400" />
    </div>

    <div v-else-if="error" class="py-4" data-testid="changelog-error">
      <div class="text-red-500 text-sm" data-cy="changelog-error-message">{{ error }}</div>
    </div>

    <div v-else class="space-y-6">
      <!-- Alerta de Versões Duplicadas -->
      <div
        v-if="hasDuplicates && duplicateWarning"
        class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6"
        data-cy="changelog-duplicate-warning"
      >
        <div class="flex items-start gap-3">
          <div class="flex-shrink-0">
            <svg class="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="text-sm font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
              {{ duplicateWarning.message }}
            </h3>
            <div class="text-sm text-yellow-700 dark:text-yellow-300 space-y-2">
              <p>
                <strong>Versões afetadas:</strong> {{ duplicateVersions.join(', ') }}
              </p>
              <div>
                <strong>Por que isso aconteceu?</strong>
                <p class="mt-1 whitespace-pre-line">{{ duplicateWarning.why_happened }}</p>
              </div>
              <div>
                <strong>Como corrigir?</strong>
                <p class="mt-1 whitespace-pre-line">{{ duplicateWarning.how_to_fix }}</p>
              </div>
              <p class="mt-2">
                <strong>Recomendação:</strong> {{ duplicateWarning.recommendation }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="unviewedVersions.length === 0" class="text-center py-8 text-neutral-500 dark:text-neutral-400">
        <p>Não há versões para exibir.</p>
        <p class="text-xs mt-2">Debug: unviewedVersions.length = {{ unviewedVersions.length }}</p>
      </div>

      <Card
        v-for="(version, index) in unviewedVersions"
        :key="version.version || index"
        :title="version.name"
        collapsible
        :collapsedDefault="!isVersionExpanded(version.version, index)"
        :persistId="`changelog-${version.version}`"
        :persistAuto="false"
      >
        <template #header-icon-left>
          <div class="text-xs w-full text-center text-neutral-500 dark:text-neutral-400">Versão</div>
          <a-tag class="text-sm font-bold w-full m-0!">{{ version.version }}</a-tag>
        </template>
        <template #actions>
          <div class="flex items-center gap-4">
            <!-- Indicador de Status "Visto" -->
            <div class="flex items-center gap-2">
              <div v-if="getVersionStatusIsViewed(version.version).value" class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <div class="flex flex-col">
                  <span class="text-xs font-medium text-green-600 dark:text-green-400">Aberto</span>
                  <span v-if="getHumanizedViewedDate(version.version)" class="text-[10px] text-green-500 dark:text-green-500 opacity-75 leading-tight">
                    {{ getHumanizedViewedDate(version.version) }}
                  </span>
                </div>
              </div>
              <div v-else class="flex items-center gap-1.5">
                <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                <span class="text-xs font-medium text-blue-600 dark:text-blue-400">Novo</span>
              </div>
            </div>
            <div class="flex items-center gap-2" @click.stop>
              <span class="text-xs text-neutral-600 dark:text-neutral-400">Lido</span>
              <ToggleSwitch
                data-cy="changelog-switch"
                data-switch="Lido"
                :data-version="version.version"
                :key="`readed-${version.version}-${versionStatus[version.version]?.is_readed ?? false}`"
                :modelValue="getVersionStatusIsReaded(version.version).value"
                :loading="getVersionStatusSaving(version.version).value.is_readed ?? false"
                @update:modelValue="(val) => {
                  updateVersionStatus(version.version, 'is_readed', val)
                }"
                @click.stop
              />
            </div>
            <div class="flex items-center gap-2" @click.stop>
              <span class="text-xs text-neutral-600 dark:text-neutral-400">Testado</span>
              <ToggleSwitch
                data-cy="changelog-switch"
                data-switch="Testado"
                :data-version="version.version"
                :key="`tested-${version.version}-${versionStatus[version.version]?.is_tested ?? false}`"
                :modelValue="getVersionStatusIsTested(version.version).value"
                :loading="getVersionStatusSaving(version.version).value.is_tested ?? false"
                @update:modelValue="(val) => {
                  updateVersionStatus(version.version, 'is_tested', val)
                }"
                @click.stop
              />
            </div>
          </div>
        </template>
        <div class="changelog-version border-b border-neutral-200 dark:border-neutral-700 pb-0 last:border-b-0 last:pb-0 flex flex-row gap-4">
          <div class="space-y-4">
            <!-- Conteúdo de texto -->
            <div
              class="changelog-description prose prose-sm max-w-none dark:prose-invert mb-4"
              v-html="version.description"
            ></div>
          </div>



          <div class="w-[30%]" v-if="version.image || getGalleryImages(version).length > 0">
            <!-- Imagem principal (largura inteira) -->
            <div v-if="version.image" class="w-full relative group">
              <img
                :src="version.image"
                :alt="version.name"
                class="rounded-lg w-full shadow-sm cursor-pointer hover:opacity-80 transition-opacity"
                style="max-height: 400px; object-fit: contain;"
                @error="handleImageError"
                @click="openImageModalFromVersion(version)"
              />
              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-lg flex items-center justify-center pointer-events-none">
                <Icon name="ZoomIn" class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            <!-- Galeria de imagens (images + screens) - 2 por linha -->
            <div v-if="getGalleryImages(version).length > 0" class="w-full mb-2!">
              <div class="text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2 mt-2!">
                Galeria de imagens:
              </div>
              <div class="grid grid-cols-5 gap-2">
                <div
                  v-for="(galleryItem, galleryIndex) in getGalleryImages(version)"
                  :key="galleryIndex"
                  class="relative group cursor-pointer aspect-square rounded-lg overflow-hidden shadow-sm hover:opacity-90 transition-opacity"
                  :style="{ backgroundImage: `url(${galleryItem.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
                  @click="openImageModalFromGallery(version, galleryIndex)"
                >
                  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors rounded-lg flex items-center justify-center">
                    <Icon name="ZoomIn" class="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity absolute" />
                    <span class="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity px-2 text-center line-clamp-2 mt-6">
                      {{ galleryItem.name || galleryItem.description }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>


        </div>




          <Card
          :key="`feedback-card-${version.version}-${feedbackCardKey.get(version.version) ?? 0}`"
          ref="(el) => setFeedbackCardRef(version.version, el)"
          title="Feedback"
          subtitle="Comente e contribua com sua visão e experiência"
          collapsible
          :collapsedDefault="feedbackCardCollapsed.get(version.version) ?? true"
          :persistId="`changelog-feedback-${version.version}`"
          :persistAuto="false"
          appearance="outline"
        >
          <!-- Formulário de Feedback -->
          <div class="space-y-3">
            <div class="grid grid-cols-3 gap-3">
              <FormField
                :id="`feedback-satisfaction-${version.version}`"
                label="Satisfação"
                type="rating-10"
                :value="getVersionStatus(version.version).value.feedback?.satisfaction || 0"
                @update:value="(val) => updateFeedback(version.version, 'satisfaction', val)"
              />
              <FormField
                :id="`feedback-functionality-${version.version}`"
                label="Funcionalidade"
                type="rating-10"
                :value="getVersionStatus(version.version).value.feedback?.functionality || 0"
                @update:value="(val) => updateFeedback(version.version, 'functionality', val)"
              />
              <FormField
                :id="`feedback-design-${version.version}`"
                label="Design"
                type="rating-10"
                :value="getVersionStatus(version.version).value.feedback?.design || 0"
                @update:value="(val) => updateFeedback(version.version, 'design', val)"
              />
              <FormField
                :id="`feedback-userexperience-${version.version}`"
                label="Experiência do Usuário"
                type="rating-10"
                :value="getVersionStatus(version.version).value.feedback?.userexperience || 0"
                @update:value="(val) => updateFeedback(version.version, 'userexperience', val)"
              />
              <FormField
                :id="`feedback-performance-${version.version}`"
                label="Performance"
                type="rating-10"
                :value="getVersionStatus(version.version).value.feedback?.performance || 0"
                @update:value="(val) => updateFeedback(version.version, 'performance', val)"
              />
              <FormField
                :id="`feedback-utility-${version.version}`"
                label="Utilidade"
                type="rating-10"
                :value="getVersionStatus(version.version).value.feedback?.utility || 0"
                @update:value="(val) => updateFeedback(version.version, 'utility', val)"
              />
            </div>
            <div class="flex w-full gap-5">
              <FormField
                :id="`feedback-comment-${version.version}`"
                label="Comentário"
                type="textarea"
                :value="getVersionStatus(version.version).value.feedback?.comment || ''"
                placeholder="Deixe seu comentário sobre esta versão..."
                :rows="3"
                @update:value="(val) => updateFeedback(version.version, 'comment', val)"
                class="flex-1"
              />
              <FormField
                :id="`feedback-bugreport-${version.version}`"
                label="Relatório de Bug"
                type="textarea"
                :value="getVersionStatus(version.version).value.feedback?.bugreport || ''"
                placeholder="Descreva algum bug encontrado..."
                :rows="3"
                @update:value="(val) => updateFeedback(version.version, 'bugreport', val)"
                class="flex-1"
              />
            </div>
            <div class="flex justify-end gap-3 pt-2" @click.stop>
              <SecondaryButton
                :label="'Deixar para depois'"
                icon="Clock"
                @click="() => collapseFeedbackCard(version.version)"
              />
              <PrimaryButton
                :label="'Enviar'"
                icon="Send"
                :loading="getVersionStatusSaving(version.version).value.feedback ?? false"
                @click="() => submitFeedback(version.version)"
              />
            </div>
          </div>
        </Card>


      </Card>
    </div>
  </div>

  <!-- Modal de imagem ampliada -->
  <AppModal
    v-model:open="imageModalOpen"
    :title="selectedImageAlt"
    :closable="false"
    :maskClosable="true"
    size="xl"
    variant="modal"
  >
    <div class="flex items-center justify-center p-4 relative">
      <img
        v-if="selectedImage"
        :src="selectedImage"
        :alt="selectedImageAlt"
        class="max-w-full max-h-[80vh] rounded-lg shadow-lg"
        @error="handleImageError"
      />
    </div>
    <template #footer>
      <div class="flex items-center justify-between w-full">
        <div class="flex gap-2">
          <SecondaryButton
            :label="'Anterior'"
            icon="ChevronLeft"
            :disabled="currentImageIndex === 0"
            @click="previousImage"
          />
          <SecondaryButton
            :label="'Próximo'"
            icon="ChevronRight"
            :disabled="currentImageIndex >= allGalleryImages.length - 1"
            @click="nextImage"
          />
        </div>
        <div class="text-xs text-neutral-500 dark:text-neutral-400">
          {{ currentImageIndex + 1 }} / {{ allGalleryImages.length }}
        </div>
        <SecondaryButton :label="$t('common.close')" @click="imageModalOpen = false" />
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed, nextTick, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { LoadingOutlined } from '@ant-design/icons-vue'
import { getJSON, postJSON } from '@services/http'
import { humanizeDate } from '@utils/humanizeDate'
import AppModal from '@components/ui/AppModal.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import Card from '@components/ui/Card.vue'
import Icon from '@components/ui/Icon.vue'
import * as notify from '@components/ui/notify'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import FormField from '@components/forms/FormField.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'

interface ChangelogImage {
  name: string
  description: string
  image: string
}

interface ChangelogModule {
  name: string
  files?: Array<{
    name: string
    description: string
    path: string
  }>
}

interface ChangelogVersion {
  version: string
  type: string
  name: string
  description: string
  image?: string
  images?: ChangelogImage[] | string[]
  date: string
  modules?: ChangelogModule[] | string[]
  screens?: ChangelogImage[]
  involved?: Array<{
    name: string
    role: string
    email?: string
  }>
}

const props = defineProps<{
  autoOpen?: boolean
}>()

const emit = defineEmits<{
  close: []
  versionsViewed: [versions: string[]]
}>()

const { t } = useI18n()
const loading = ref(false)
const error = ref<string | null>(null)
const unviewedVersions = ref<ChangelogVersion[]>([])
const hasDuplicates = ref(false)
const duplicateVersions = ref<string[]>([])
const duplicateWarning = ref<{
  message: string
  affected_versions: string[]
  recommendation: string
  why_happened: string
  how_to_fix: string
} | null>(null)
const imageModalOpen = ref(false)
const selectedImage = ref<string | null>(null)
const selectedImageAlt = ref<string>('')
const allGalleryImages = ref<Array<{ name?: string; description?: string; image: string }>>([])
const currentImageIndex = ref(0)
const expandedVersions = ref<Set<string>>(new Set())
const cardRefs = ref<Map<string, any>>(new Map())
const feedbackCardRefs = ref<Map<string, any>>(new Map())
const feedbackCardCollapsed = ref<Map<string, boolean>>(new Map())
const feedbackCardKey = ref<Map<string, number>>(new Map()) // Usado para forçar re-render
const feedbackToastShown = ref<Map<string, number>>(new Map()) // Controla toasts para evitar duplicatas
const versionStatus = ref<Record<string, {
  is_viewed: boolean
  is_tested: boolean
  is_readed: boolean
  is_opened: string | null
  open_count: number
  feedback: {
    satisfaction?: number
    functionality?: number
    design?: number
    userexperience?: number
    performance?: number
    utility?: number
    comment?: string
    bugreport?: string
  } | null
  saving?: {
    is_viewed?: boolean
    is_tested?: boolean
    is_readed?: boolean
    feedback?: boolean
  }
}>>({})

// Função para obter o status de uma versão (retorna referência direta do ref)
const getVersionStatusRef = (version: string) => {
  if (!versionStatus.value[version]) {
    // Inicializa com um objeto completamente novo e isolado
    versionStatus.value[version] = {
      is_viewed: false,
      is_tested: false,
      is_readed: false,
      is_opened: null,
      open_count: 0,
      feedback: null,
      saving: {
        is_viewed: false,
        is_tested: false,
        is_readed: false,
        feedback: false,
      },
    }
  }
  return versionStatus.value[version]
}

// Cache de computed properties para cada versão (evita criar novos computed a cada render)
const versionComputedCache = new Map<string, {
  is_viewed: ComputedRef<boolean>
  is_tested: ComputedRef<boolean>
  is_readed: ComputedRef<boolean>
  is_opened: ComputedRef<string | null>
  saving: ComputedRef<{
    is_viewed: boolean
    is_tested: boolean
    is_readed: boolean
    feedback: boolean
  }>
}>()

// Função helper para obter valores reativos de uma versão específica
// Usa cache para evitar criar novos computed a cada render
const getVersionStatusIsViewed = (version: string) => {
  if (!versionComputedCache.has(version)) {
    versionComputedCache.set(version, {
      is_viewed: computed(() => versionStatus.value[version]?.is_viewed ?? false),
      is_tested: computed(() => versionStatus.value[version]?.is_tested ?? false),
      is_readed: computed(() => versionStatus.value[version]?.is_readed ?? false),
      is_opened: computed(() => versionStatus.value[version]?.is_opened ?? null),
      saving: computed((): {
        is_viewed: boolean
        is_tested: boolean
        is_readed: boolean
        feedback: boolean
      } => {
        const saving = versionStatus.value[version]?.saving
        return {
          is_viewed: saving?.is_viewed ?? false,
          is_tested: saving?.is_tested ?? false,
          is_readed: saving?.is_readed ?? false,
          feedback: saving?.feedback ?? false,
        }
      }) as ComputedRef<{
        is_viewed: boolean
        is_tested: boolean
        is_readed: boolean
        feedback: boolean
      }>,
    })
  }
  return versionComputedCache.get(version)!.is_viewed
}

const getVersionStatusIsTested = (version: string) => {
  if (!versionComputedCache.has(version)) {
    getVersionStatusIsViewed(version) // Inicializa o cache se necessário
  }
  return versionComputedCache.get(version)!.is_tested
}

const getVersionStatusIsReaded = (version: string) => {
  if (!versionComputedCache.has(version)) {
    getVersionStatusIsViewed(version) // Inicializa o cache se necessário
  }
  return versionComputedCache.get(version)!.is_readed
}

const getVersionStatusSaving = (version: string) => {
  if (!versionComputedCache.has(version)) {
    getVersionStatusIsViewed(version) // Inicializa o cache se necessário
  }
  return versionComputedCache.get(version)!.saving
}

const getVersionStatusIsOpened = (version: string) => {
  if (!versionComputedCache.has(version)) {
    getVersionStatusIsViewed(version) // Inicializa o cache se necessário
  }
  return versionComputedCache.get(version)!.is_opened
}

/**
 * Humaniza a data de visualização de uma versão
 */
const getHumanizedViewedDate = (version: string): string => {
  const isOpened = getVersionStatusIsOpened(version).value
  if (!isOpened) {
    return ''
  }
  return humanizeDate(isOpened) || ''
}

// Helper para obter o objeto completo (usado em outros lugares)
const getVersionStatus = (version: string) => {
  return computed(() => {
    const status = versionStatus.value[version]
    if (!status) {
      return {
        is_viewed: false,
        is_tested: false,
        is_readed: false,
        is_opened: null,
        open_count: 0,
        feedback: null,
        saving: {
          is_viewed: false,
          is_tested: false,
          is_readed: false,
          feedback: false,
        },
      }
    }
    return {
      is_viewed: status.is_viewed ?? false,
      is_tested: status.is_tested ?? false,
      is_readed: status.is_readed ?? false,
      is_opened: status.is_opened ?? null,
      open_count: status.open_count ?? 0,
      feedback: status.feedback ? { ...status.feedback } : null,
      saving: {
        is_viewed: status.saving?.is_viewed ?? false,
        is_tested: status.saving?.is_tested ?? false,
        is_readed: status.saving?.is_readed ?? false,
        feedback: status.saving?.feedback ?? false,
      },
    }
  })
}

// Função para atualizar o status de uma versão específica
// ESTRATÉGIA: Atualiza APENAS a versão específica, sem tocar nas outras
// Isso evita re-renderização desnecessária de outros componentes
const updateVersionStatusValue = async (version: string, updates: {
  is_viewed?: boolean
  is_tested?: boolean
  is_readed?: boolean
  is_opened?: string | null
  open_count?: number
  feedback?: typeof versionStatus.value[string]['feedback']
  saving?: {
    is_viewed?: boolean
    is_tested?: boolean
    is_readed?: boolean
    feedback?: boolean
  }
}) => {
  // Obtém o estado atual (ou cria um novo se não existir)
  const currentRef = getVersionStatusRef(version)

  // CRIA um NOVO objeto APENAS para esta versão específica
  // IMPORTANTE: Não toca nas outras versões para evitar re-renderização
  const newStatus: typeof versionStatus.value[string] = {
    is_viewed: updates.is_viewed !== undefined ? updates.is_viewed : currentRef.is_viewed,
    is_tested: updates.is_tested !== undefined ? updates.is_tested : currentRef.is_tested,
    is_readed: updates.is_readed !== undefined ? updates.is_readed : currentRef.is_readed,
    is_opened: updates.is_opened !== undefined ? updates.is_opened : currentRef.is_opened,
    open_count: updates.open_count !== undefined ? updates.open_count : currentRef.open_count,
    feedback: updates.feedback !== undefined
      ? (updates.feedback ? { ...updates.feedback } : null)
      : (currentRef.feedback ? { ...currentRef.feedback } : null),
    saving: {
      is_viewed: updates.saving?.is_viewed !== undefined ? updates.saving.is_viewed : (currentRef.saving?.is_viewed ?? false),
      is_tested: updates.saving?.is_tested !== undefined ? updates.saving.is_tested : (currentRef.saving?.is_tested ?? false),
      is_readed: updates.saving?.is_readed !== undefined ? updates.saving.is_readed : (currentRef.saving?.is_readed ?? false),
      feedback: updates.saving?.feedback !== undefined ? updates.saving.feedback : (currentRef.saving?.feedback ?? false),
    },
  }

  // CRÍTICO: Cria uma NOVA referência para o objeto versionStatus.value inteiro
  // Isso garante que o Vue detecte a mudança de forma granular e não re-renderize outras versões
  // Estratégia: cria um novo objeto Record copiando todas as versões com DEEP COPY, mas substituindo apenas a versão atualizada
  // IMPORTANTE: Deep copy garante que cada versão tenha sua própria referência completamente isolada
  const updatedVersionStatus: typeof versionStatus.value = {}

  // Deep copy de todas as versões existentes (exceto a que está sendo atualizada)
  for (const [v, status] of Object.entries(versionStatus.value)) {
    if (v === version) {
      // Para a versão que está sendo atualizada, usa o novo status (já é uma nova referência)
      updatedVersionStatus[v] = newStatus
    } else {
      // Para as outras versões, cria uma NOVA referência completa (deep copy)
      // Isso garante que mudanças em uma versão não afetem outras
      updatedVersionStatus[v] = {
        is_viewed: status.is_viewed,
        is_tested: status.is_tested,
        is_readed: status.is_readed,
        is_opened: status.is_opened,
        open_count: status.open_count,
        feedback: status.feedback ? { ...status.feedback } : null,
        saving: {
          is_viewed: status.saving?.is_viewed ?? false,
          is_tested: status.saving?.is_tested ?? false,
          is_readed: status.saving?.is_readed ?? false,
          feedback: status.saving?.feedback ?? false,
        },
      }
    }
  }

  // Se a versão não existia antes, adiciona ela
  if (!versionStatus.value[version]) {
    updatedVersionStatus[version] = newStatus
  }

  // Atualiza o ref com o novo objeto (isso força o Vue a detectar a mudança)
  versionStatus.value = updatedVersionStatus

  // Aguarda o próximo tick do Vue para garantir que a reatividade foi processada
  await nextTick()
}

// Funções para gerenciar URL
const updateUrlParams = (expanded: string[]) => {
  try {
    const url = new URL(window.location.href)
    if (expanded.length > 0) {
      url.searchParams.set('changelog_expanded', expanded.join(','))
    } else {
      url.searchParams.delete('changelog_expanded')
    }
    window.history.replaceState({}, '', url.toString())
  } catch (err) {
    console.error('Erro ao atualizar URL:', err)
  }
}

const readExpandedFromUrl = (): Set<string> => {
  try {
    const url = new URL(window.location.href)
    const expandedParam = url.searchParams.get('changelog_expanded')
    if (expandedParam) {
      return new Set(expandedParam.split(',').filter(Boolean))
    }
  } catch (err) {
    console.error('Erro ao ler URL:', err)
  }
  return new Set()
}

const isVersionExpanded = (version: string, index: number): boolean => {
  // Se há versões expandidas na URL, usa elas
  if (expandedVersions.value.size > 0) {
    return expandedVersions.value.has(version)
  }
  // Caso contrário, primeiro card (index 0) aberto por padrão
  return index === 0
}

// Observa mudanças nos cards e atualiza URL
const handleCardToggle = (version: string, isExpanded: boolean) => {
  if (isExpanded) {
    expandedVersions.value.add(version)
  } else {
    expandedVersions.value.delete(version)
  }
  updateUrlParams(Array.from(expandedVersions.value))
}

// Observa mudanças no localStorage do Card e sincroniza com URL
const syncCardStateFromLocalStorage = () => {
  const newExpanded = new Set<string>()
  unviewedVersions.value.forEach((version: ChangelogVersion) => {
    try {
      const key = `ui:card:collapsed:changelog-${version.version}`
      const stored = localStorage.getItem(key)
      if (stored === 'false') {
        newExpanded.add(version.version)
      }
    } catch {}
  })

  // Se não há nada no localStorage e não há na URL, expande o primeiro
  if (newExpanded.size === 0 && expandedVersions.value.size === 0 && unviewedVersions.value.length > 0) {
    newExpanded.add(unviewedVersions.value[0].version)
  }

  expandedVersions.value = newExpanded
  if (newExpanded.size > 0) {
    updateUrlParams(Array.from(newExpanded))
  }
}

// Flag para evitar múltiplas chamadas simultâneas
let isFetching = false

/**
 * Garante que a store de auth está inicializada antes de fazer requisições
 */
async function ensureAuthStoreReady(): Promise<void> {
  const auth = useAuthStore(pinia)

  // Se não tem token, tentar carregar do storage
  if (!auth.token) {
    try {
      auth.loadFromStorage()
    } catch (err) {
      console.warn('Erro ao carregar auth do storage:', err)
    }
  }

  // Aguardar um pouco para garantir que a store foi inicializada
  // Isso é necessário porque a store pode estar sendo inicializada em paralelo
  if (!auth.token) {
    await new Promise(resolve => setTimeout(resolve, 100))
    // Tentar novamente após o delay
    if (!auth.token) {
      try {
        auth.loadFromStorage()
      } catch (err) {
        console.warn('Erro ao carregar auth do storage (segunda tentativa):', err)
      }
    }
  }
}

const fetchChangelog = async () => {
  // Evitar múltiplas chamadas simultâneas
  if (isFetching) {
    console.warn('fetchChangelog já está em execução, ignorando chamada duplicada')
    return
  }

  isFetching = true
  loading.value = true
  error.value = null

  try {
    // Garantir que a store de auth está pronta antes de fazer a requisição
    await ensureAuthStoreReady()

    const response = await getJSON('/v1/changelog')

    // A API retorna { success: true, data: { ... } }
    // getJSON retorna res.data, então temos { success: true, data: { ... } }
    const data = response?.data || response

    console.log('Changelog response:', response)
    console.log('Changelog data:', data)

    if (data) {
      // Armazena informações sobre duplicatas
      hasDuplicates.value = data.has_duplicates ?? false
      duplicateVersions.value = data.duplicate_versions ?? []
      duplicateWarning.value = data.duplicate_warning ?? null

      // Se não há versões não vistas, mostra todas as versões (para quando o usuário abre manualmente)
      if (data.has_unviewed && data.unviewed_versions && data.unviewed_versions.length > 0) {
        // PRIMEIRO: Marca todas as versões não vistas como vistas ANTES de exibir
        // Isso garante que na próxima abertura do modal, elas não aparecerão novamente
        const versionsToMark = data.unviewed_versions.map((v: ChangelogVersion) => v.version)

        try {
          // Marca todas as versões como vistas de uma vez via API
          await postJSON('/v1/changelog/mark-multiple-viewed', { versions: versionsToMark })
          console.log('✅ Versões marcadas como vistas:', versionsToMark)
        } catch (err) {
          console.error('❌ Erro ao marcar versões como vistas:', err)
          // Continua mesmo se falhar, para não bloquear a exibição
        }

        // Define as versões para exibir
        unviewedVersions.value = data.unviewed_versions

        // Incrementa contador de aberturas e carrega dados de status para cada versão
        // Isso atualiza o estado local com os dados mais recentes (incluindo is_opened)
        await Promise.all(unviewedVersions.value.map(async (version) => {
          // Incrementa contador de aberturas (isso também atualiza is_opened)
          await incrementOpenCount(version.version)
          // Depois carrega os dados atualizados
          await loadVersionData(version.version)
        }))
      } else if (data.versions && data.versions.length > 0) {
        // Mostra todas as versões se não há versões não vistas (abertura manual)
        // Neste caso, não marca automaticamente como visto, pois o usuário já viu tudo
        unviewedVersions.value = data.versions

        // Ainda assim, incrementa o contador para rastrear aberturas
        await Promise.all(unviewedVersions.value.map(async (version) => {
          await incrementOpenCount(version.version)
          await loadVersionData(version.version)
        }))
      } else {
        unviewedVersions.value = []
      }
    } else {
      unviewedVersions.value = []
    }

    console.log('Unviewed versions:', unviewedVersions.value)
  } catch (err: any) {
    console.error('Erro ao buscar changelog:', err)

    // Tratar erro 401 especificamente
    if (err?.response?.status === 401) {
      error.value = 'Você precisa estar autenticado para ver o changelog. Por favor, faça login novamente.'
      console.error('Erro 401: Token de autenticação inválido ou expirado')
    } else {
      error.value = err.response?.data?.message || 'Erro ao carregar changelog'
    }
  } finally {
    loading.value = false
    isFetching = false
  }
}

const loadVersionData = async (version: string) => {
  try {
    const response = await getJSON(`/v1/changelog/${version}/data`)
    const data = response?.data || response

    if (data) {
      // CRIA um novo objeto completamente isolado para esta versão específica
      await updateVersionStatusValue(version, {
        is_viewed: data.is_viewed || false,
        is_tested: data.is_tested || false,
        is_readed: data.is_readed || false,
        is_opened: data.is_opened || null,
        open_count: data.open_count || 0,
        feedback: data.feedback || null,
        saving: {
          is_viewed: false,
          is_tested: false,
          is_readed: false,
          feedback: false,
        },
      })
    }
  } catch (err) {
    console.error(`Erro ao carregar dados da versão ${version}:`, err)
    // CRIA um novo objeto completamente isolado para esta versão específica
    await updateVersionStatusValue(version, {
      is_viewed: false,
      is_tested: false,
      is_readed: false,
      is_opened: null,
      open_count: 0,
      feedback: null,
      saving: {
        is_viewed: false,
        is_tested: false,
        is_readed: false,
        feedback: false,
      },
    })
  }
}

const incrementOpenCount = async (version: string) => {
  try {
    console.log('Incrementando open_count para versão:', version)
    const response = await postJSON('/v1/changelog/increment-open-count', { version })
    console.log('Resposta do increment-open-count:', response)

    // Atualiza o estado local com os dados retornados diretamente
    const data = response?.data || response
    if (data) {
      await updateVersionStatusValue(version, {
        is_viewed: data.is_viewed ?? false,
        is_tested: data.is_tested ?? false,
        is_readed: data.is_readed ?? false,
        is_opened: data.is_opened || null,
        open_count: data.open_count || 0,
        feedback: data.feedback || null,
        saving: {
          is_viewed: false,
          is_tested: false,
          is_readed: false,
          feedback: false,
        },
      })
    }
  } catch (err: any) {
    console.error(`Erro ao incrementar contador para versão ${version}:`, err)
    console.error('Detalhes do erro:', {
      message: err?.message,
      response: err?.response?.data,
      status: err?.response?.status,
      headers: err?.response?.headers,
    })
  }
}

const updateVersionStatus = async (version: string, field: 'is_viewed' | 'is_tested' | 'is_readed', value: boolean) => {
  console.log(`[updateVersionStatus] === INÍCIO === Versão: ${version}, Campo: ${field}, Valor: ${value}`)

  // Garante que o objeto existe para esta versão específica
  const currentBefore = getVersionStatusRef(version)
  console.log(`[updateVersionStatus] Estado ANTES para versão ${version}:`, {
    is_viewed: currentBefore.is_viewed,
    is_tested: currentBefore.is_tested,
    saving: { ...currentBefore.saving },
  })

  // Atualização otimista: atualiza o valor do campo imediatamente para melhor UX
  // CRIA um novo objeto completamente isolado APENAS para esta versão específica
  // Apenas o campo específico recebe loading=true e o valor é atualizado
  await updateVersionStatusValue(version, {
    [field]: value, // Atualiza o valor imediatamente (otimista)
    saving: {
      is_viewed: field === 'is_viewed' ? true : currentBefore.saving.is_viewed,
      is_tested: field === 'is_tested' ? true : currentBefore.saving.is_tested,
      is_readed: field === 'is_readed' ? true : currentBefore.saving.is_readed,
      feedback: currentBefore.saving.feedback ?? false,
    },
  })

  const currentAfter = getVersionStatusRef(version)
  console.log(`[updateVersionStatus] Estado DEPOIS de definir loading para versão ${version}:`, {
    is_viewed: currentAfter.is_viewed,
    is_tested: currentAfter.is_tested,
    saving: { ...currentAfter.saving },
  })

  try {
    console.log(`Atualizando ${field} para versão ${version}:`, value)
    const response = await postJSON('/v1/changelog/update-status', {
      version,
      [field]: value,
    })

    console.log('Resposta do update-status:', response)

    // postJSON retorna res.data, que já é { success: true, data: { ... } }
    const apiData = response?.data || response

    console.log('Dados extraídos da API:', apiData)

    if (apiData) {
      // CRIA um novo objeto completamente isolado APENAS para esta versão específica
      const current = getVersionStatusRef(version)
      console.log(`[updateVersionStatus] Atualizando com dados da API para versão ${version}:`, apiData)

      // Atualiza com os dados da API, garantindo que o campo específico tenha o valor correto
      // IMPORTANTE: Usa o valor enviado para o campo específico, e os dados da API para os outros campos
      await updateVersionStatusValue(version, {
        // Para o campo que foi atualizado, sempre usa o valor que foi enviado
        is_viewed: field === 'is_viewed' ? value : (apiData.is_viewed !== undefined ? apiData.is_viewed : current.is_viewed),
        is_tested: field === 'is_tested' ? value : (apiData.is_tested !== undefined ? apiData.is_tested : current.is_tested),
        is_readed: field === 'is_readed' ? value : (apiData.is_readed !== undefined ? apiData.is_readed : current.is_readed),
        is_opened: apiData.is_opened !== undefined ? apiData.is_opened : current.is_opened,
        open_count: apiData.open_count !== undefined ? apiData.open_count : current.open_count,
        feedback: apiData.feedback !== undefined ? apiData.feedback : current.feedback,
        saving: {
          is_viewed: field === 'is_viewed' ? false : current.saving.is_viewed,
          is_tested: field === 'is_tested' ? false : current.saving.is_tested,
          is_readed: field === 'is_readed' ? false : current.saving.is_readed,
          feedback: current.saving.feedback ?? false,
        },
      })

      const finalStatus = getVersionStatusRef(version)
      console.log(`[updateVersionStatus] Status ${field} atualizado com sucesso para versão ${version}:`, value)
      console.log(`[updateVersionStatus] Estado FINAL para versão ${version}:`, {
        is_viewed: finalStatus.is_viewed,
        is_tested: finalStatus.is_tested,
        saving: { ...finalStatus.saving },
      })

      // Verifica se outras versões foram afetadas (debug)
      Object.keys(versionStatus.value).forEach(v => {
        if (v !== version) {
          const otherStatus = versionStatus.value[v]
          console.log(`[updateVersionStatus] Estado de outra versão ${v}:`, {
            is_viewed: otherStatus.is_viewed,
            is_tested: otherStatus.is_tested,
            saving: { ...otherStatus.saving },
          })
        }
      })
    } else {
      console.warn('Resposta vazia ou inválida, mas atualizando localmente')
      // CRIA um novo objeto completamente isolado APENAS para esta versão específica
      const current = getVersionStatusRef(version)
      await updateVersionStatusValue(version, {
        [field]: value,
        saving: {
          is_viewed: field === 'is_viewed' ? false : current.saving.is_viewed,
          is_tested: field === 'is_tested' ? false : current.saving.is_tested,
          is_readed: field === 'is_readed' ? false : current.saving.is_readed,
          feedback: current.saving.feedback ?? false,
        },
      })
    }
  } catch (err: any) {
    console.error(`Erro ao atualizar ${field} para versão ${version}:`, err)
    console.error('Detalhes do erro:', {
      message: err?.message,
      response: err?.response?.data,
      status: err?.response?.status,
      headers: err?.response?.headers,
    })
    // Reverte o valor em caso de erro - CRIA um novo objeto completamente isolado
    const current = getVersionStatusRef(version)
    await updateVersionStatusValue(version, {
      [field]: !value,
      saving: {
        is_viewed: field === 'is_viewed' ? false : current.saving.is_viewed,
        is_tested: field === 'is_tested' ? false : current.saving.is_tested,
        is_readed: field === 'is_readed' ? false : current.saving.is_readed,
        feedback: current.saving.feedback ?? false,
      },
    })
  } finally {
    // Remove o loading apenas para o campo específico da versão específica
    // CRIA um novo objeto completamente isolado APENAS para esta versão específica
    const current = getVersionStatusRef(version)
    await updateVersionStatusValue(version, {
      saving: {
        is_viewed: field === 'is_viewed' ? false : current.saving.is_viewed,
        is_tested: field === 'is_tested' ? false : current.saving.is_tested,
        is_readed: field === 'is_readed' ? false : current.saving.is_readed,
        feedback: current.saving.feedback ?? false,
      },
    })
  }
}

const updateFeedback = async (version: string, field: string, value: any) => {
  // Garante que o objeto existe e tem sua própria referência de saving
  if (!versionStatus.value[version]) {
    versionStatus.value[version] = {
      is_viewed: false,
      is_tested: false,
      is_readed: false,
      is_opened: null,
      open_count: 0,
      feedback: {},
      saving: {
        is_viewed: false,
        is_tested: false,
        is_readed: false,
        feedback: false,
      },
    }
  }

  // CRIA um novo objeto completamente isolado para esta versão específica
  const currentStatus = getVersionStatusRef(version)

  if (!currentStatus.feedback) {
    await updateVersionStatusValue(version, {
      feedback: {},
    })
  }

  // Atualiza localmente primeiro usando a função helper
  const currentFeedback = getVersionStatusRef(version).feedback || {}
  await updateVersionStatusValue(version, {
    feedback: {
      ...currentFeedback,
      [field]: value,
    },
    saving: {
      feedback: true,
    },
  })

  // Debounce para não fazer muitas requisições
  // Marca que há um debounce pendente para evitar que submitFeedback mostre toast duplicado
  clearTimeout((versionStatus.value[version] as any).feedbackTimeout)

  // Marca que não foi enviado manualmente ainda
  if (!(versionStatus.value[version] as any).feedbackSubmitted) {
    ;(versionStatus.value[version] as any).feedbackTimeout = setTimeout(async () => {
      // Verifica se não foi enviado manualmente enquanto o timeout estava aguardando
      if ((versionStatus.value[version] as any).feedbackSubmitted) {
        return // Não executa se já foi enviado manualmente
      }

      try {
        const currentStatus = getVersionStatusRef(version)
        const feedback = currentStatus.feedback ? { ...currentStatus.feedback } : {}
        const response = await postJSON('/v1/changelog/update-status', {
          version,
          feedback,
        })

        const data = response?.data || response
        if (data && data.feedback) {
          // CRIA um novo objeto completamente isolado para esta versão específica
          await updateVersionStatusValue(version, {
            feedback: data.feedback,
          })
        }
        // Não mostra toast aqui - apenas o submitFeedback deve mostrar toast
      } catch (err) {
        console.error(`Erro ao atualizar feedback para versão ${version}:`, err)
        // Não mostra toast aqui - apenas o submitFeedback deve mostrar toast
      } finally {
        // CRIA um novo objeto completamente isolado para esta versão específica
        const current = getVersionStatusRef(version)
        await updateVersionStatusValue(version, {
          saving: {
            feedback: false,
          },
        })
      }
    }, 500)
  }
}

/**
 * Define a referência do card de feedback para uma versão
 */
const setFeedbackCardRef = (version: string, el: any) => {
  if (el) {
    feedbackCardRefs.value.set(version, el)
  } else {
    feedbackCardRefs.value.delete(version)
  }
}

/**
 * Colapsa o card de feedback de uma versão
 * Esta função garante que o card seja fechado usando múltiplas estratégias
 */
const collapseFeedbackCard = async (version: string): Promise<void> => {
  return new Promise((resolve) => {
    // Estratégia 1: Atualiza o estado reativo e localStorage primeiro
    feedbackCardCollapsed.value.set(version, true)

    const persistId = `changelog-feedback-${version}`
    const storageKey = `ui:card:collapsed:${persistId}`

    try {
      localStorage.setItem(storageKey, 'true')
    } catch (err) {
      // Ignora erros de localStorage
    }

    let resolved = false
    const markResolved = () => {
      if (!resolved) {
        resolved = true
        resolve()
      }
    }

    // Função auxiliar para fechar o card
    const tryCollapse = (): boolean => {
      // Estratégia 2: Tenta usar a referência do componente (mais confiável)
      const cardRef = feedbackCardRefs.value.get(version)
      if (cardRef) {
        // Tenta usar collapse() primeiro (sempre fecha)
        if (typeof (cardRef as any).collapse === 'function') {
          try {
            ;(cardRef as any).collapse()
            // Força atualização do estado reativo também
            feedbackCardCollapsed.value.set(version, true)
            setTimeout(() => markResolved(), 100)
            return true
          } catch (err) {
            console.warn('[collapseFeedbackCard] Erro ao chamar collapse():', err)
          }
        }

        // Fallback: usa toggleCollapse() se collapse() não funcionou
        if (typeof (cardRef as any).toggleCollapse === 'function') {
          try {
            const isCollapsed = (cardRef as any).collapsed
            if (isCollapsed === false || isCollapsed === undefined || isCollapsed === null) {
              ;(cardRef as any).toggleCollapse()
              // Força atualização do estado reativo também
              feedbackCardCollapsed.value.set(version, true)
              setTimeout(() => markResolved(), 100)
              return true
            } else {
              // Já está fechado
              markResolved()
              return true
            }
          } catch (err) {
            console.warn('[collapseFeedbackCard] Erro ao chamar toggleCollapse():', err)
          }
        }

        // Tenta acessar diretamente a propriedade collapsed e forçar o fechamento
        try {
          if ((cardRef as any).collapsed !== undefined) {
            ;(cardRef as any).collapsed.value = true
            feedbackCardCollapsed.value.set(version, true)
            setTimeout(() => markResolved(), 100)
            return true
          }
        } catch (err) {
          // Continua para DOM
        }
      }

      // Estratégia 3: Usa DOM para encontrar e fechar o card
      // Busca todos os cards de feedback
      const allCards = document.querySelectorAll('.rounded-\\[10px\\]')

      for (const card of Array.from(allCards)) {
        const header = card.querySelector('[data-testid="card-header"]')
        if (!header || !header.textContent?.includes('Feedback')) {
          continue
        }

        // Verifica se é o card da versão correta
        let foundVersion = false
        let currentElement: Element | null = card.parentElement

        // Procura pela versão nos elementos pais
        let levels = 0
        while (currentElement && !foundVersion && levels < 10) {
          const versionTag = currentElement.querySelector('a-tag')
          if (versionTag && versionTag.textContent === version) {
            foundVersion = true
            break
          }
          currentElement = currentElement.parentElement
          levels++
        }

        if (foundVersion) {
          const content = card.querySelector('[data-testid="card-content"]')
          if (content) {
            const isVisible = window.getComputedStyle(content as HTMLElement).display !== 'none'

            if (isVisible) {
              // Tenta clicar no botão de toggle primeiro
              const toggleButton = card.querySelector('[data-role="card-toggle"]')
              if (toggleButton) {
                ;(toggleButton as HTMLElement).click()
                setTimeout(() => markResolved(), 150)
              } else {
                // Se não encontrou o botão, clica no header
                ;(header as HTMLElement).click()
                setTimeout(() => markResolved(), 150)
              }
              return true
            } else {
              // Já está fechado
              markResolved()
              return true
            }
          }
        }
      }

      return false
    }

    // Estratégia 4: Força re-render mudando a key do componente
    const currentKey = feedbackCardKey.value.get(version) ?? 0
    feedbackCardKey.value.set(version, currentKey + 1)

    // Aguarda um pouco para o re-render acontecer
    nextTick(() => {
      // Tenta fechar usando a referência atualizada
      if (tryCollapse()) {
        return
      }

      // Se ainda não funcionou, tenta após delays progressivos
      setTimeout(() => {
        if (tryCollapse()) {
          return
        }
        setTimeout(() => {
          if (tryCollapse()) {
            return
          }
          setTimeout(() => {
            if (tryCollapse()) {
              return
            }
            // Última tentativa - resolve mesmo se não funcionou
            markResolved()
          }, 300)
        }, 200)
      }, 100)
    })
  })
}

/**
 * Envia o feedback imediatamente (sem debounce)
 */
const submitFeedback = async (version: string) => {
  // Proteção contra múltiplas chamadas simultâneas
  const submittingKey = `submitting-${version}`
  if ((versionStatus.value[version] as any)?.[submittingKey]) {
    console.warn(`[submitFeedback] Já está enviando feedback para versão ${version}, ignorando chamada duplicada`)
    return
  }

  try {
    // Marca que está enviando para evitar chamadas duplicadas
    if (!versionStatus.value[version]) {
      versionStatus.value[version] = {} as any
    }
    ;(versionStatus.value[version] as any)[submittingKey] = true
    ;(versionStatus.value[version] as any).feedbackSubmitted = true

    // Cancela qualquer timeout pendente de updateFeedback para evitar duplicação
    const timeout = (versionStatus.value[version] as any)?.feedbackTimeout
    if (timeout) {
      clearTimeout(timeout)
      ;(versionStatus.value[version] as any).feedbackTimeout = null
    }

    const currentStatus = getVersionStatusRef(version)
    const feedback = currentStatus.feedback ? { ...currentStatus.feedback } : {}

    // Marca como salvando
    await updateVersionStatusValue(version, {
      saving: {
        feedback: true,
      },
    })

    // Envia imediatamente
    const response = await postJSON('/v1/changelog/update-status', {
      version,
      feedback,
    })

    const data = response?.data || response
    if (data && data.feedback) {
      await updateVersionStatusValue(version, {
        feedback: data.feedback,
      })
    }

    // Mostra toast de sucesso (apenas uma vez, com proteção contra duplicatas)
    const lastToastTime = feedbackToastShown.value.get(version) || 0
    const now = Date.now()
    const timeSinceLastToast = now - lastToastTime

    // Só mostra toast se não foi mostrado nos últimos 2 segundos (evita duplicatas)
    if (timeSinceLastToast > 2000) {
      feedbackToastShown.value.set(version, now)
      const toastKey = `feedback-success-${version}`
      notify.success({
        key: toastKey,
        message: 'Feedback enviado com sucesso',
        description: 'Seu feedback foi salvo e será considerado para melhorias futuras.',
        duration: 4,
      })
    }

    // Colapsa o card após enviar
    await nextTick()
    await collapseFeedbackCard(version)
  } catch (err: any) {
    console.error(`Erro ao enviar feedback para versão ${version}:`, err)

    // Mostra toast de erro (apenas uma vez, com proteção contra duplicatas)
    const lastToastTime = feedbackToastShown.value.get(`error-${version}`) || 0
    const now = Date.now()
    const timeSinceLastToast = now - lastToastTime

    // Só mostra toast se não foi mostrado nos últimos 2 segundos (evita duplicatas)
    if (timeSinceLastToast > 2000) {
      feedbackToastShown.value.set(`error-${version}`, now)
      const toastKey = `feedback-error-${version}`
      notify.error({
        key: toastKey,
        message: 'Erro ao enviar feedback',
        description: err?.message || 'Ocorreu um erro ao salvar seu feedback. Tente novamente.',
        duration: 5,
      })
    }

    // Mesmo em caso de erro, tenta fechar o card
    await collapseFeedbackCard(version)
  } finally {
    // Reseta as flags após um delay para permitir novos envios
    setTimeout(() => {
      if (versionStatus.value[version]) {
        ;(versionStatus.value[version] as any)[submittingKey] = false
        ;(versionStatus.value[version] as any).feedbackSubmitted = false
      }
    }, 1000)

    await updateVersionStatusValue(version, {
      saving: {
        feedback: false,
      },
    })
  }
}

const markVersionsAsViewed = async () => {
  if (unviewedVersions.value.length === 0) {
    return
  }

  const versions = unviewedVersions.value.map((v) => v.version)

  try {
    await postJSON('/v1/changelog/mark-multiple-viewed', { versions })
    emit('versionsViewed', versions)
  } catch (err) {
    console.error('Erro ao marcar versões como vistas:', err)
  }
}

const getVersionTypeClass = (type: string) => {
  const classes: Record<string, string> = {
    production: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    dev: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    hmg: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    alpha: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    beta: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    mg: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  }

  return classes[type] || classes.production
}

const formatDate = (dateString: string) => {
  if (!dateString) {
    return ''
  }

  try {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  } catch {
    return dateString
  }
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const openImageModal = (imageUrl: string, alt: string) => {
  selectedImage.value = imageUrl
  selectedImageAlt.value = alt
  imageModalOpen.value = true
}

const openImageModalFromVersion = (version: ChangelogVersion) => {
  const gallery = getGalleryImages(version)
  // Se houver imagem principal, adiciona no início da galeria
  if (version.image) {
    gallery.unshift({
      name: version.name,
      description: '',
      image: version.image,
    })
  }
  allGalleryImages.value = gallery
  currentImageIndex.value = 0
  selectedImage.value = gallery[0].image
  selectedImageAlt.value = gallery[0].name || gallery[0].description || version.name
  imageModalOpen.value = true
}

const openImageModalFromGallery = (version: ChangelogVersion, index: number) => {
  const gallery = getGalleryImages(version)
  // Se houver imagem principal, adiciona no início da galeria
  if (version.image) {
    gallery.unshift({
      name: version.name,
      description: '',
      image: version.image,
    })
    // Ajusta o índice porque adicionamos a imagem principal no início
    index = index + 1
  }
  allGalleryImages.value = gallery
  currentImageIndex.value = index
  selectedImage.value = gallery[index].image
  selectedImageAlt.value = gallery[index].name || gallery[index].description || `${version.name} - Imagem ${index}`
  imageModalOpen.value = true
}

const nextImage = () => {
  if (currentImageIndex.value < allGalleryImages.value.length - 1) {
    currentImageIndex.value++
    const image = allGalleryImages.value[currentImageIndex.value]
    selectedImage.value = image.image
    selectedImageAlt.value = image.name || image.description || `Imagem ${currentImageIndex.value + 1}`
  }
}

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
    const image = allGalleryImages.value[currentImageIndex.value]
    selectedImage.value = image.image
    selectedImageAlt.value = image.name || image.description || `Imagem ${currentImageIndex.value + 1}`
  }
}

const getGalleryImages = (version: ChangelogVersion): Array<{ name?: string; description?: string; image: string }> => {
  const gallery: Array<{ name?: string; description?: string; image: string }> = []

  // Adiciona imagens do array images
  if (version.images && Array.isArray(version.images)) {
    version.images.forEach((img) => {
      if (typeof img === 'string') {
        gallery.push({ image: img })
      } else if (img && typeof img === 'object' && 'image' in img) {
        gallery.push({
          name: img.name,
          description: img.description,
          image: img.image,
        })
      }
    })
  }

  // Adiciona screens
  if (version.screens && Array.isArray(version.screens)) {
    version.screens.forEach((screen) => {
      if (screen && typeof screen === 'object' && 'image' in screen) {
        gallery.push({
          name: screen.name,
          description: screen.description,
          image: screen.image,
        })
      }
    })
  }

  return gallery
}

onMounted(() => {
  // Lê versões expandidas da URL
  expandedVersions.value = readExpandedFromUrl()

  fetchChangelog().then(() => {
    // Aplica versões expandidas da URL ao localStorage dos cards
    if (expandedVersions.value.size > 0) {
      expandedVersions.value.forEach((version: string) => {
        try {
          const key = `ui:card:collapsed:changelog-${version}`
          localStorage.setItem(key, 'false') // false = não collapsed = expandido
        } catch {}
      })
    } else if (unviewedVersions.value.length > 0) {
      // Se não há versões na URL, expande o primeiro por padrão
      const firstVersion = unviewedVersions.value[0].version
      expandedVersions.value.add(firstVersion)
      updateUrlParams([firstVersion])
      try {
        const key = `ui:card:collapsed:changelog-${firstVersion}`
        localStorage.setItem(key, 'false')
      } catch {}
    }

    // Observa mudanças no localStorage para sincronizar com URL
    syncCardStateFromLocalStorage()

    // Observa mudanças no localStorage periodicamente (reduzido para evitar loops)
    // Usar um intervalo maior e adicionar proteção contra loops
    let lastSyncTime = Date.now()
    const interval = setInterval(() => {
      // Só sincronizar se passou tempo suficiente desde a última sincronização
      const now = Date.now()
      if (now - lastSyncTime >= 1000 && !isUpdatingExpanded) {
        lastSyncTime = now
        syncCardStateFromLocalStorage()
      }
    }, 2000) // Aumentar intervalo para 2 segundos

    // Limpa o intervalo quando o componente for desmontado
    return () => clearInterval(interval)
  })
})

// Flag para evitar loops infinitos no watch
let isUpdatingExpanded = false

// Observa mudanças nas versões e atualiza estado expandido
watch(unviewedVersions, (newVersions, oldVersions) => {
  // Evitar loops infinitos: só atualizar se realmente mudou
  if (isUpdatingExpanded) {
    return
  }

  // Comparar apenas os números de versão para evitar reatividade desnecessária
  const newVersionStrings = new Set(newVersions.map(v => v.version))
  const oldVersionStrings = oldVersions ? new Set(oldVersions.map(v => v.version)) : new Set()

  // Se as versões não mudaram, não fazer nada
  if (newVersionStrings.size === oldVersionStrings.size &&
      Array.from(newVersionStrings).every(v => oldVersionStrings.has(v))) {
    return
  }

  isUpdatingExpanded = true

  try {
    // Garante que versões da URL que não existem mais sejam removidas
    const validVersions = newVersionStrings
    const filtered = new Set(Array.from(expandedVersions.value).filter(v => validVersions.has(v)))

    // Se não há versões expandidas e há versões disponíveis, expande a primeira
    if (filtered.size === 0 && newVersions.length > 0) {
      filtered.add(newVersions[0].version)
    }

    // Só atualizar se realmente mudou
    const filteredArray = Array.from(filtered)
    const currentArray = Array.from(expandedVersions.value)
    if (filteredArray.length !== currentArray.length ||
        !filteredArray.every(v => currentArray.includes(v))) {
      expandedVersions.value = filtered
      if (filtered.size > 0) {
        updateUrlParams(filteredArray)
        // Sincroniza com localStorage
        filtered.forEach((version: string) => {
          try {
            const key = `ui:card:collapsed:changelog-${version}`
            localStorage.setItem(key, 'false')
          } catch {}
        })
      }
    }
  } finally {
    // Usar nextTick para garantir que a atualização foi processada
    setTimeout(() => {
      isUpdatingExpanded = false
    }, 0)
  }
}, { deep: false }) // Mudar para false para evitar watch profundo desnecessário

defineExpose({
  markVersionsAsViewed,
  fetchChangelog,
  unviewedVersions,
})
</script>

<style scoped>
.changelog-description :deep(p) {
  margin-bottom: 0.75rem;
}

.changelog-description :deep(ul),
.changelog-description :deep(ol) {
  margin-left: 1.5rem;
  margin-bottom: 0.75rem;
}

.changelog-description :deep(li) {
  margin-bottom: 0.25rem;
}

.changelog-description :deep(h1),
.changelog-description :deep(h2),
.changelog-description :deep(h3) {
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.changelog-description :deep(a) {
  color: rgb(59 130 246);
  text-decoration: underline;
}

.changelog-description :deep(a:hover) {
  color: rgb(37 99 235);
}
</style>

