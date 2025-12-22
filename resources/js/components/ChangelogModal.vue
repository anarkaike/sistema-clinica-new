<template>
  <div class="changelog-modal">
    <div v-if="loading" class="flex items-center justify-center py-8">
      <LoadingOutlined class="w-6 h-6 text-neutral-400" />
    </div>

    <div v-else-if="error" class="py-4" data-testid="changelog-error">
      <div class="text-red-500 text-sm" data-cy="changelog-error-message">{{ error }}</div>
    </div>

    <div v-else class="space-y-6">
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
          <a-tag class="text-sm font-bold w-full m-0!">1.0.0</a-tag>
        </template>
        <template #actions>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <span class="text-xs text-neutral-600 dark:text-neutral-400">Visto</span>
              <ToggleSwitch
                :key="`viewed-${version.version}-${versionStatus[version.version]?.is_viewed ?? false}`"
                :modelValue="getVersionStatusIsViewed(version.version).value"
                :loading="getVersionStatusSaving(version.version).value.is_viewed ?? false"
                @update:modelValue="(val) => {
                  updateVersionStatus(version.version, 'is_viewed', val)
                }"
              />
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs text-neutral-600 dark:text-neutral-400">Testado</span>
              <ToggleSwitch
                :key="`tested-${version.version}-${versionStatus[version.version]?.is_tested ?? false}`"
                :modelValue="getVersionStatusIsTested(version.version).value"
                :loading="getVersionStatusSaving(version.version).value.is_tested ?? false"
                @update:modelValue="(val) => {
                  updateVersionStatus(version.version, 'is_tested', val)
                }"
              />
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs text-neutral-600 dark:text-neutral-400">Lido</span>
              <ToggleSwitch
                :key="`readed-${version.version}-${versionStatus[version.version]?.is_readed ?? false}`"
                :modelValue="getVersionStatusIsReaded(version.version).value"
                :loading="getVersionStatusSaving(version.version).value.is_readed ?? false"
                @update:modelValue="(val) => {
                  updateVersionStatus(version.version, 'is_readed', val)
                }"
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

            <!-- Módulos com informações detalhadas -->
            <div>

              <div v-if="version.involved && version.involved.length > 0" class="mt-4 pt-4">
                <div class="flex flex-wrap gap-5">
                  <div
                    v-for="(person, personIndex) in version.involved"
                    :key="personIndex"
                    class="inline-flex flex-col"
                  >
                    <span class="font-semibold text-sm">
                      {{ person.name }}
                    </span>
                    <span class="text-[10px] -mt-0.5 text-neutral-500 dark:text-neutral-400">
                      {{ person.role }}
                    </span>
                  </div>
                </div>
              </div>
            </div>




            <Card
              title="Feedback"
              subtitle="Comente e contribua com sua visão e experiência"

              collapsible
              :collapsedDefault="!isVersionExpanded(version.version, index)"
              :persistId="`changelog-${version.version}`"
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
                </div>
            </Card>

            <div v-if="version.modules && version.modules.length > 0" class="mt-4">
              <div class="space-y-2">
                <div
                  v-for="(module, moduleIndex) in version.modules"
                  :key="moduleIndex"
                  class="py-1 pr-2 pb-2"
                >
                  <div class="font-semibold text-sm text-neutral-900 dark:text-neutral-100 mb-2">
                    {{ typeof module === 'string' ? module : module.name }}
                  </div>
                  <div v-if="typeof module === 'object' && module.files && module.files.length > 0" class="space-y-2">
                    <div
                      v-for="(file, fileIndex) in module.files"
                      :key="fileIndex"
                      class="text-xs flex gap-3 items-center pl-3"
                    >
                      <div class=" flex-1 font-medium text-neutral-700 dark:text-neutral-300">{{ file.name }}</div>
                      <div v-if="file.description" class="flex-3  text-neutral-500 dark:text-neutral-400">
                        {{ file.description }}
                      </div>
                      <div v-if="file.path" class="flex-2  text-neutral-400 dark:text-neutral-500 font-mono text-[10px]">
                        {{ file.path }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>



          <div class="w-[30%]">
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
import { getJSON, postJSON } from '@/services/http'
import AppModal from '@components/ui/AppModal.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import Card from '@components/ui/Card.vue'
import Icon from '@components/ui/Icon.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import FormField from '@components/forms/FormField.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useAuthStore } from '@/stores/auth'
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
const imageModalOpen = ref(false)
const selectedImage = ref<string | null>(null)
const selectedImageAlt = ref<string>('')
const allGalleryImages = ref<Array<{ name?: string; description?: string; image: string }>>([])
const currentImageIndex = ref(0)
const expandedVersions = ref<Set<string>>(new Set())
const cardRefs = ref<Map<string, any>>(new Map())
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
  // #region agent log
  const beforeState = Object.keys(versionStatus.value).reduce((acc, v) => {
    acc[v] = {
      is_viewed: versionStatus.value[v]?.is_viewed ?? false,
      is_tested: versionStatus.value[v]?.is_tested ?? false,
      is_readed: versionStatus.value[v]?.is_readed ?? false,
      saving: { ...versionStatus.value[v]?.saving },
    }
    return acc
  }, {} as Record<string, any>)
  fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:517',message:'updateVersionStatusValue ENTRY',data:{version,updates,beforeState},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H1'})}).catch(()=>{});
  // #endregion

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

  // #region agent log
  const afterState = Object.keys(versionStatus.value).reduce((acc, v) => {
    acc[v] = {
      is_viewed: versionStatus.value[v]?.is_viewed ?? false,
      is_tested: versionStatus.value[v]?.is_tested ?? false,
      is_readed: versionStatus.value[v]?.is_readed ?? false,
      saving: { ...versionStatus.value[v]?.saving },
    }
    return acc
  }, {} as Record<string, any>)
  const changedVersions = Object.keys(beforeState).filter(v =>
    JSON.stringify(beforeState[v]) !== JSON.stringify(afterState[v])
  )
  const unexpectedChanges = changedVersions.filter(v => v !== version)

  // VALIDAÇÃO CRÍTICA: Verifica se apenas a versão esperada mudou
  if (unexpectedChanges.length > 0) {
    console.error(`[updateVersionStatusValue] ⚠️ ATENÇÃO: Versões inesperadas foram alteradas:`, unexpectedChanges)
    console.error(`[updateVersionStatusValue] Estado antes:`, beforeState)
    console.error(`[updateVersionStatusValue] Estado depois:`, afterState)
  } else {
    console.log(`[updateVersionStatusValue] ✅ Apenas a versão ${version} foi alterada corretamente`)
  }

  fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:550',message:'updateVersionStatusValue EXIT',data:{version,afterState,changedVersions,expectedChanged:[version],unexpectedChanges},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H1'})}).catch(()=>{});
  // #endregion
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
      // Se não há versões não vistas, mostra todas as versões
      if (data.has_unviewed && data.unviewed_versions && data.unviewed_versions.length > 0) {
        unviewedVersions.value = data.unviewed_versions
      } else if (data.versions && data.versions.length > 0) {
        // Mostra todas as versões se não há versões não vistas
        unviewedVersions.value = data.versions
      } else {
        unviewedVersions.value = []
      }

      // Incrementa contador de aberturas e carrega dados de status para cada versão
      // A ordem é importante: primeiro incrementa (que marca is_viewed automaticamente), depois carrega os dados
      await Promise.all(unviewedVersions.value.map(async (version) => {
        // Incrementa contador de aberturas (isso marca is_viewed = true automaticamente na primeira vez)
        await incrementOpenCount(version.version)
        // Depois carrega os dados atualizados
        await loadVersionData(version.version)
      }))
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
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:782',message:'updateVersionStatus ENTRY',data:{version,field,value,allVersions:Object.keys(versionStatus.value),allStates:Object.keys(versionStatus.value).reduce((acc,k)=>{acc[k]={is_viewed:versionStatus.value[k]?.is_viewed,is_tested:versionStatus.value[k]?.is_tested,is_readed:versionStatus.value[k]?.is_readed,saving:versionStatus.value[k]?.saving};return acc},{})},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H2'})}).catch(()=>{});
  // #endregion
  console.log(`[updateVersionStatus] === INÍCIO === Versão: ${version}, Campo: ${field}, Valor: ${value}`)

  // Garante que o objeto existe para esta versão específica
  const currentBefore = getVersionStatusRef(version)
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:789',message:'BEFORE updateVersionStatusValue',data:{version,currentBefore:JSON.parse(JSON.stringify(currentBefore)),allVersions:Object.keys(versionStatus.value)},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H3'})}).catch(()=>{});
  // #endregion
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
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:812',message:'AFTER updateVersionStatusValue (loading)',data:{version,currentAfter:JSON.parse(JSON.stringify(currentAfter)),allVersions:Object.keys(versionStatus.value),allStates:Object.keys(versionStatus.value).reduce((acc,k)=>{acc[k]={is_viewed:versionStatus.value[k]?.is_viewed,is_tested:versionStatus.value[k]?.is_tested,is_readed:versionStatus.value[k]?.is_readed,saving:versionStatus.value[k]?.saving};return acc},{})},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H3'})}).catch(()=>{});
  // #endregion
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

      // #region agent log
      const beforeApiUpdate = Object.keys(versionStatus.value).reduce((acc,k)=>{acc[k]={is_viewed:versionStatus.value[k]?.is_viewed,is_tested:versionStatus.value[k]?.is_tested,is_readed:versionStatus.value[k]?.is_readed,saving:versionStatus.value[k]?.saving};return acc},{});
      fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:842',message:'BEFORE updateVersionStatusValue (API response)',data:{version,field,value,apiData,beforeApiUpdate},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H3'})}).catch(()=>{});
      // #endregion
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
      // #region agent log
      const afterApiUpdate = Object.keys(versionStatus.value).reduce((acc,k)=>{acc[k]={is_viewed:versionStatus.value[k]?.is_viewed,is_tested:versionStatus.value[k]?.is_tested,is_readed:versionStatus.value[k]?.is_readed,saving:versionStatus.value[k]?.saving};return acc},{});
      fetch('http://127.0.0.1:7242/ingest/85273dfa-addb-4225-998c-55d3592037e5',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChangelogModal.vue:863',message:'AFTER updateVersionStatusValue (API response)',data:{version,field,value,afterApiUpdate,changedVersions:Object.keys(beforeApiUpdate).filter(k=>JSON.stringify(beforeApiUpdate[k])!==JSON.stringify(afterApiUpdate[k]))},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'H3'})}).catch(()=>{});
      // #endregion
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
  clearTimeout((versionStatus.value[version] as any).feedbackTimeout)
  ;(versionStatus.value[version] as any).feedbackTimeout = setTimeout(async () => {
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
    } catch (err) {
      console.error(`Erro ao atualizar feedback para versão ${version}:`, err)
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

