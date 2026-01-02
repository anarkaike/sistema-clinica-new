---
title: Telas de Listagem de Entidade
subtitle: Padrão EntityIndexPage
description: Padrões, fluxos e regras para telas de listagem de entidades (EntityIndexPage).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../../README.md) > [Entidades](README.md) > Entity Index Page

# 📋 Telas de Listagem de Entidade

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Detalhamento dos padrões, fluxos e regras para telas de listagem de entidades no sistema.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Componentes Reutilizáveis](../20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md) • [Estrutura de Módulos](../20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Arquitetura](#-arquitetura-e-componentes) • [Componentes](#-componentes-principais)


## Visão Geral

Este documento detalha os padrões, fluxos, regras e estrutura dos componentes envolvendo `EntityIndexPage.vue` para implementação de telas de listagem de entidades no sistema.

**Arquivo base:** `resources/js/components/pages/EntityIndexPage.vue`

**Exemplos de implementação:**
- `resources/js/Pages/NewPages/Services/ServicesPage.vue`
- `resources/js/Pages/NewPages/Users/UsersPage.vue`

## Arquitetura e Componentes

### Hierarquia de Componentes

```
EntityIndexPage (componente base)
├── AppShell (layout principal)
│   ├── header-actions (slot)
│   │   ├── FiltersButton (opcional)
│   │   └── CreateUpdateButton (se formComponent fornecido)
│   └── body-content (slot)
│       ├── Card
│       │   ├── default slot (lista de itens)
│       │   └── PaginationBar
│       │       └── extra slot (sincronização)
│       └── footer-content (slot)
└── AppGlobalModal (modal global gerenciado via useModal)
    └── formComponent (componente de formulário)
        └── ServiceForm / UserForm / etc
```

### Componentes Principais

#### 1. EntityIndexPage

**Arquivo:** `resources/js/components/pages/EntityIndexPage.vue`

**Propósito:** Componente base que fornece estrutura padronizada para listagem de entidades com:
- Busca (debounce)
- Paginação
- Filtros
- Sincronização
- Modal de formulário (criação/edição)

#### 2. ServiceForm / UserForm / etc

**Localização:** `resources/js/modules/<entidade>/ui/<Entidade>Form.vue`

**Propósito:** Componente de formulário específico da entidade que:
- Gerencia estado do formulário (via `useForm` do Inertia)
- Expõe método `submit()` via `defineExpose`
- Usa `useEditingEntity` para obter entidade em edição
- Pode ser fragmentado em partes colapsáveis usando `Collapse`

#### 3. ListServices / ListUsers / etc

**Localização:** `resources/js/modules/<entidade>/ui/List<Entidade>.vue`

**Propósito:** Componente de lista específico que:
- Recebe parâmetros de busca, paginação e filtros
- Usa `useFilteredPagedList` para filtrar dados do catálogo
- Renderiza itens usando `ListCard` e `ListEntityItem`
- Emite eventos `edit-click` e `delete-click`

## Props do EntityIndexPage

### Props Obrigatórias

```typescript
{
  pages: number,                    // Total de páginas
  onSyncNow: () => void,            // Função de sincronização
}
```

### Props de Estado (v-model)

```typescript
{
  search: string,                   // Texto de busca
  page: number,                     // Página atual
  pageSize: number,                 // Itens por página
  filters: Record<string, any>,     // Filtros aplicados
  editingEntity: any | null,        // Entidade sendo editada
  formData: any | null,             // Dados adicionais do formulário
}
```

### Props de Informação

```typescript
{
  lastSyncLabel: string,            // Label da última sincronização
  lastSyncText?: string,            // Texto do label (padrão: 'common.lastSync')
  syncing?: boolean,                // Indica se está sincronizando
  searchPlaceholder?: string,       // Placeholder do campo de busca
  syncLabel?: string,               // Label do botão de sincronizar
}
```

### Props de Formulário

```typescript
{
  formComponent?: Component,        // Componente do formulário
  formModalTitle?: string,          // Título do modal (criação)
  formModalSubtitle?: string,       // Subtítulo do modal (criação)
  formModalEditTitle?: string,      // Título do modal (edição)
  formModalEditSubtitle?: string,   // Subtítulo do modal (edição)
  formModalVariant?: 'modal' | 'drawer',  // Tipo de modal
  formModalPlacement?: 'top' | 'right' | 'bottom' | 'left',  // Posição do drawer
  formModalIcon?: string,           // Ícone do modal
  formModalSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full',  // Tamanho do modal
  createButtonLabel?: string,       // Label do botão criar
}
```

### Props de Layout

```typescript
{
  title?: string,                   // Título da página (passado para AppShell)
  subtitle?: string,                // Subtítulo da página
  titleIcon?: string,               // Ícone do título
  titlePage?: string,               // Título da página
  subtitlePage?: string,            // Subtítulo da página
  titleLinks?: Array<{              // Links do título
    label: string,
    icon: string,
    to: string
  }>,
}
```

## Slots do EntityIndexPage

### Slot `header-actions`

**Localização:** Cabeçalho do AppShell, antes do botão "Criar"

**Uso típico:** Botões de filtros ou ações adicionais

**Exemplo:**
```vue
<template #header-actions>
  <FiltersButton 
    :categories="serviceFilterCategories" 
    v-model:modelValue="filters" 
    :persistInUrl="true" 
    paramPrefix="uf" 
    :counts="filterCounts" 
  />
</template>
```

### Slot `default`

**Localização:** Dentro do Card, área principal da lista

**Props fornecidas pelo slot:**
- `search: string` - Texto de busca (para requests)
- `searchLive: string` - Texto de busca em tempo real (para filtros client-side)
- `page: number` - Página atual
- `per_page: number` - Itens por página
- `filters: Record<string, any>` - Filtros aplicados

**Exemplo:**
```vue
<template #default="{ search, searchLive, page, per_page, filters }">
  <ListServices
    :businessId="businessId"
    :search="search"
    :searchLive="searchLive"
    :page="page"
    :per_page="per_page"
    :filters="filters"
    :onCreate="() => entityIndexPageRef?.openFormModal()"
    @edit-click="handleEditService"
    @delete-click="handleDeleteService"
  />
</template>
```

## Estrutura de uma Página de Listagem

### Template Básico

```vue
<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    title-icon="Menu"
    :title="t('entities.service.title')"
    :subtitle="t('entities.service.subtitle')"
    :title-page="t('entities.service.titlePage')"
    :subtitle-page="t('entities.service.subtitlePage')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('services.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="ServiceForm"
    :formModalTitle="t('services.newService')"
    :formModalSubtitle="t('services.creatingNewService')"
    :formModalEditTitle="t('services.editService')"
    :formModalEditSubtitle="t('services.editingService')"
    :createButtonLabel="t('services.newService')"
  >
    <template #header-actions>
      <FiltersButton 
        :categories="serviceFilterCategories" 
        v-model:modelValue="filters" 
        :persistInUrl="true" 
        paramPrefix="uf" 
        :counts="filterCounts" 
      />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListServices
        :businessId="businessId"
        :search="search"
        :searchLive="searchLive"
        :page="page"
        :per_page="per_page"
        :filters="filters"
        :onCreate="() => entityIndexPageRef?.openFormModal()"
        @edit-click="handleEditService"
        @delete-click="handleDeleteService"
      />
    </template>
  </EntityIndexPage>
</template>
```

### Script Setup - Estrutura Completa

```typescript
<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import ListServices from '../../../modules/services/ui/ListServices.vue'
import ServiceForm from '../../../modules/services/ui/ServiceForm.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '../../../stores/auth'
import { pinia } from '../../../stores'
import { useServicesCatalog } from '../../../modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../../common/lists/useEntityIndex'
import { serviceMatches, scopeByBusiness } from '../../../modules/services/utils/filter'
import { servicesKeys, keyToString } from '../../../modules/services/data/keys'
import { resyncStaleServices } from '../../../modules/services/data/queries'
import { useFilterCounts } from '@/composables/useFilterCounts'
import { FilterCategoryFactory } from '../../../common/filters/factory/FilterCategoryFactory'
import type { Service } from '../../../modules/services/domain/model'
import { useEditingEntity } from '@/composables/useEditingEntity'

const { t } = useI18n()

// 1. Estado reativo
const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const { editingEntity, setEditingEntity } = useEditingEntity()
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

// 2. Business ID
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

// 3. Store e Catálogo
const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)

// 4. Filtros client-side e paginação
const { meta } = useFilteredPagedList(records, { 
  businessIdRef: businessId, 
  searchRef: search, 
  pageRef: page, 
  perPageRef: pageSize, 
  matchFn: serviceMatches, 
  scopeFn: scopeByBusiness 
})

// 5. Sincronização e queries
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId, 
  store, 
  servicesKeys, 
  resyncStaleServices, 
  { 
    searchRef: search, 
    pageRef: page, 
    pageSizeRef: pageSize, 
    filtersRef: filters 
  }
)

// 6. Categorias de filtros
const filterFactory = new FilterCategoryFactory(businessId)
const serviceFilterCategories = computed(() => [
  // ... categorias de filtro
])

// 7. Contadores de filtros
const { filterCounts } = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: serviceFilterCategories,
  matchFunction: serviceMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(servicesKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})

// 8. Handlers de ações
const handleEditService = (service: Service) => {
  setEditingEntity(service)
  entityIndexPageRef.value?.openEditModal(service)
}

const handleDeleteService = (service: Service) => {
  if (confirm('Tem certeza que deseja excluir este serviço?')) {
    Inertia.delete(route('services.destroy', service.id), {
      onSuccess: () => {
        services.value = services.value.filter(s => s.id !== service.id)
      },
      onError: () => {
        alert('Erro ao excluir serviço')
      }
    })
  }
}

// 9. Estado de sincronização
const syncing = ref(false)
</script>
```

## Fluxo de Dados

### 1. Inicialização

```
1. Página monta → EntityIndexPage recebe props
2. useEntityIndex inicializa → Busca dados do catálogo
3. useFilteredPagedList filtra → Aplica busca e filtros client-side
4. ListServices renderiza → Exibe itens filtrados
```

### 2. Busca

```
1. Usuário digita → searchInput atualizado (debounce 800ms)
2. Após debounce → emit('update:search') disparado
3. useEntityIndex detecta mudança → page resetado para 1
4. Query refetch → Busca no backend
5. Catálogo atualizado → ListServices re-renderiza
```

### 3. Paginação

```
1. Usuário muda página → page atualizado via v-model
2. emit('update:page') disparado
3. useFilteredPagedList recalcula → Itens da nova página
4. ListServices re-renderiza → Exibe nova página
```

### 4. Filtros

```
1. Usuário aplica filtro → filters atualizado via v-model
2. emit('update:filters') disparado (deep watch)
3. useFilteredPagedList recalcula → Aplica filtros client-side
4. useEntityIndex detecta mudança → Query refetch
5. Catálogo atualizado → ListServices re-renderiza
```

### 5. Criação de Entidade

```
1. Usuário clica "Criar" → openFormModal() chamado
2. EntityIndexPage.openFormModal() → emit('update:editingEntity', null)
3. useModal.openModal() → Configura modal global
4. useEditingEntity.setEditingEntity(null) → Limpa entidade
5. Modal abre → ServiceForm monta
6. ServiceForm usa useEditingEntity → editingEntity.value = null (criação)
7. Formulário vazio → Usuário preenche
8. Usuário clica "Salvar" → submit() chamado
9. ServiceForm.submit() → form.post() ou form.put()
10. onSuccess → closeModal() + clearEditingEntity()
11. useEntityIndex refetch → Lista atualizada
```

### 6. Edição de Entidade

```
1. Usuário clica "Editar" → handleEditService(service) chamado
2. editingEntity.value = service → Atualiza estado local
3. entityIndexPageRef.openEditModal(service) → Abre modal
4. EntityIndexPage.openFormModal(service) → Passa entidade
5. useModal.openModal({ entity: service }) → Configura modal
6. useEditingEntity.setEditingEntity(service) → Define entidade
7. Modal abre → ServiceForm monta
8. ServiceForm usa useEditingEntity → editingEntity.value = service
9. watch(editingEntity) → form.defaults(service) + form.reset()
10. Formulário preenchido → Usuário edita
11. Usuário clica "Salvar" → submit() chamado
12. ServiceForm.submit() → form.put(`/services/${id}`)
13. onSuccess → closeModal() + clearEditingEntity()
14. useEntityIndex refetch → Lista atualizada
```

## Formulários Fragmentados (Collapse)

### Conceito

Para formulários complexos, é possível fragmentar em seções colapsáveis usando o componente `Collapse`:

**Exemplo:** ServiceForm com 3 seções:
- `main` - Dados principais
- `recommendations` - Recomendações pré/pós sessão
- `professionals` - Profissionais associados

### Estrutura do ServiceForm

```vue
<template>
  <a-form class="ctn-service-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { useForm } from '@inertiajs/vue3'
import { useEditingEntity } from '@/composables/useEditingEntity'
import ServiceMainForm from './forms/ServiceMainForm.vue'
import ServiceMainLine from './forms/ServiceMainLine.vue'
import ServiceRecommendationsForm from './forms/ServiceRecommendationsForm.vue'
import ServiceRecommendationsLine from './forms/ServiceRecommendationsLine.vue'
import Collapse from '@/components/ui/Collapse.vue'

const { editingEntity, clearEditingEntity } = useEditingEntity()
const activeFormTab = ref(['main']) // Abas abertas por padrão

const panels = {
  main: {
    header: ServiceMainLine,      // Componente do cabeçalho
    content: ServiceMainForm,     // Componente do conteúdo
  },
  recommendations: {
    header: ServiceRecommendationsLine,
    content: ServiceRecommendationsForm,
  },
  // ... outras seções
}

const form = useForm<Service>({
  // ... campos do formulário
})

// Resetar formulário quando entidade mudar
watch(editingEntity, (service) => {
  if (service) {
    form.defaults(service as Service)
    form.reset()
  } else {
    form.reset()
  }
}, { immediate: true })

const submit = () => {
  const options = {
    onSuccess: () => {
      emit('close')
      clearEditingEntity()
    },
  }

  if (editingEntity.value) {
    form.put(`/services/${editingEntity.value.id}`, options)
  } else {
    form.post('/services', options)
  }
}

defineExpose({
  submit
})
</script>
```

### Componentes de Seção

Cada seção possui dois componentes:

#### 1. Componente de Cabeçalho (Line)

**Exemplo:** `ServiceMainLine.vue`

**Propósito:** Exibe resumo da seção no cabeçalho do collapse

**Características:**
- Recebe `modelValue` (form completo)
- Usa `computed` para calcular valores derivados
- Exibe tags, status, informações resumidas
- Responsivo (oculta informações em mobile)

**Exemplo:**
```vue
<template>
  <div class="text-xs/4 flex justify-between items-center pr-2">
    <div>
      <template v-if="localForm.name">
        {{ t('services.registeredNewProcedure', { name: localForm.name }) }}
      </template>
      <template v-else>
        {{ t('services.newProcedure') }}
      </template>
      <span :class="localForm.is_active ? '!text-green-500' : '!text-red-500'">
        <CheckCircleOutlined v-if="localForm.is_active" />
        <PauseCircleOutlined v-else />
        {{ localForm.is_active ? t('common.active') : t('common.inactive') }}
      </span>
    </div>
    <a-tag>
      {{ localForm.category?.name || t('services.categoryPlaceholder') }}
    </a-tag>
    <!-- Mais informações resumidas -->
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>
```

#### 2. Componente de Conteúdo (Form)

**Exemplo:** `ServiceMainForm.vue`

**Propósito:** Exibe campos editáveis da seção

**Características:**
- Recebe `modelValue` (form completo)
- Usa `FormField` para campos
- Calcula valores derivados (ex: status display)
- Busca opções dinâmicas (lookups, relacionamentos)

**Exemplo:**
```vue
<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField id="image" label="Imagem" type="image" v-model="localForm.image" />
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <FormField id="name" label="Nome" type="text" v-model:value="localForm.name" />
        <FormField id="duration" label="Duração" type="number" v-model:value="localForm.duration_minutes" />
        <!-- Mais campos -->
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// Valores derivados
const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})

// Opções dinâmicas
const statusQuery = useServiceStatusOptions('value')
const statusOptions = computed(() => statusQuery.data?.value || [])
</script>
```

### Padrões para Seções

1. **Nomenclatura:** `<Entidade><Seção>Line.vue` e `<Entidade><Seção>Form.vue`
2. **Props:** Sempre `modelValue` do tipo da entidade completa
3. **Emits:** Sempre `update:modelValue`
4. **Computed:** Usar `localForm` computed para v-model bidirecional
5. **Valores Derivados:** Usar computed com get/set para campos calculados
6. **Lookups:** Usar hooks específicos (`useServiceStatusOptions`, etc.)

## Composables e Hooks

### useEntityIndex

**Localização:** `resources/js/common/lists/useEntityIndex.ts`

**Propósito:** Gerencia sincronização e queries de entidade

**Retorna:**
- `pages: number` - Total de páginas
- `lastSyncLabel: string` - Label da última sincronização
- `onSyncNow: () => void` - Função para forçar sincronização

**Uso:**
```typescript
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId,      // Ref<number>
  store,           // Store do catálogo
  servicesKeys,    // Objeto com funções de chaves
  resyncStaleServices,  // Função de resync
  {
    searchRef: search,
    pageRef: page,
    pageSizeRef: pageSize,
    filtersRef: filters
  }
)
```

### useFilteredPagedList

**Localização:** `resources/js/common/lists/useFilteredPagedList.ts`

**Propósito:** Filtra e pagina dados do catálogo client-side

**Retorna:**
- `items: Ref<Array<T>>` - Itens filtrados e paginados
- `meta: { total, from, to, lastPage }` - Metadados de paginação

**Uso:**
```typescript
const { items, meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: searchLive,  // Busca em tempo real
  pageRef: page,
  perPageRef: pageSize,
  matchFn: serviceMatches,  // Função de matching
  scopeFn: scopeByBusiness  // Função de escopo
})
```

### useEditingEntity

**Localização:** `resources/js/composables/useEditingEntity.ts`

**Propósito:** Gerencia entidade globalmente editada (compartilhada entre componentes)

### useFilterComposables (Padrão de Filtros)

**Localização:** `resources/js/modules/<entidade>/composables/use<Entidade>Filters.ts`

**Propósito:** Centraliza a lógica de configuração dos filtros específicos de uma entidade, promovendo reusabilidade e organização. Este composable retorna as categorias de filtro (`FilterCategory[]`) que são utilizadas pelo componente `FiltersButton` no `EntityIndexPage`.

**Estrutura:**
Um `use<Entidade>Filters` composable tipicamente:
1.  Importa `FilterCategoryFactory` para criar categorias de filtro de forma padronizada.
2.  Define as opções de filtro (ex: status, tipo, período) usando a fábrica.
3.  Retorna um `computed` que contém um array de `FilterCategory[]`.

**Exemplo (`useUserFilters.ts`):**

```typescript
import { computed, Ref } from 'vue'
import { FilterCategoryFactory } from '@/common/filters/factory/FilterCategoryFactory'
import { useI18n } from 'vue-i18n'
import { FilterCategory } from '@/common/filters/FilterCategory'

interface UseUserFiltersOptions {
  businessId: Ref<number | null | undefined>
}

export function useUserFilters(options: UseUserFiltersOptions): Ref<FilterCategory[]> {
  const { t } = useI18n()
  const filterFactory = new FilterCategoryFactory(options.businessId)

  return computed(() => [
    filterFactory.createSelectFilter({
      name: 'status',
      label: t('users.filter.status.label'),
      placeholder: t('users.filter.status.placeholder'),
      options: [
        { value: 'active', label: t('common.active') },
        { value: 'inactive', label: t('common.inactive') },
      ],
    }),
    filterFactory.createSelectFilter({
      name: 'profile',
      label: t('users.filter.profile.label'),
      placeholder: t('users.filter.profile.placeholder'),
      options: [
        { value: 'admin', label: t('users.profile.admin') },
        { value: 'doctor', label: t('users.profile.doctor') },
        { value: 'patient', label: t('users.profile.patient') },
      ],
    }),
    filterFactory.createDateRangeFilter({
      name: 'createdAt',
      label: t('users.filter.createdAt.label'),
      placeholder: t('users.filter.createdAt.placeholder'),
    }),
    filterFactory.createDateRangeFilter({
      name: 'accessTime',
      label: t('users.filter.accessTime.label'),
      placeholder: t('users.filter.accessTime.placeholder'),
    }),
  ])
}
```

**Integração com `EntityIndexPage` e `FiltersButton`:**

No `script setup` da sua página de listagem (ex: `UsersPage.vue`), você importará e usará o composable de filtro:

```typescript
// ... outras importações
import { useUserFilters } from '@/modules/users/composables/useUserFilters'

// ... estado reativo e businessId

// 6. Categorias de filtros
const { userFilterCategories } = useUserFilters({ businessId })

// ... restante do script
```

E no template, você passará `userFilterCategories` para o slot `header-actions` do `EntityIndexPage`:

```vue
<template #header-actions>
  <FiltersButton
    :categories="userFilterCategories"
    v-model:modelValue="filters"
    :persistInUrl="true"
    paramPrefix="uf"
    :counts="filterCounts"
  />
</template>
```

Dessa forma, a lógica de configuração dos filtros é encapsulada e reutilizável, mantendo a página de listagem mais limpa e focada na orquestração dos componentes.

**Retorna:**
- `editingEntity: Ref<EditableEntity | null>` - Entidade atual
- `setEditingEntity: (entity) => void` - Define entidade
- `clearEditingEntity: () => void` - Limpa entidade

**Uso no formulário:**
```typescript
const { editingEntity, clearEditingEntity } = useEditingEntity()

watch(editingEntity, (service) => {
  if (service) {
    form.defaults(service)
    form.reset()
  }
}, { immediate: true })
```

### useModal

**Localização:** `resources/js/composables/useModal.ts`

**Propósito:** Gerencia estado global do modal

**Funções:**
- `openModal(options)` - Abre modal com componente
- `closeModal()` - Fecha modal e limpa estado

**Uso:**
```typescript
const { openModal, closeModal } = useModal()

openModal({
  component: ServiceForm,
  entity: service,
  title: 'Editar Serviço',
  subtitle: 'Atualize os dados do serviço',
  variant: 'modal',
  size: 'lg',
  buttons: [
    // Botões customizados
  ]
})
```

### useFilterCounts

**Localização:** `resources/js/composables/useFilterCounts.ts`

**Propósito:** Calcula contadores de itens por filtro

**Retorna:**
- `filterCounts: Ref<Record<string, number>>` - Contadores por categoria de filtro

**Uso:**
```typescript
const { filterCounts } = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: serviceFilterCategories,
  matchFunction: serviceMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(servicesKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})
```

## Filtros

### FilterCategoryFactory

**Localização:** `resources/js/common/filters/factory/FilterCategoryFactory.ts`

**Propósito:** Factory para criar categorias de filtro padronizadas

**Métodos:**
- `createLookupFilter(options)` - Filtro por lookup
- `createProviderFilter(options)` - Filtro por provider
- `createPeriodFilter(options)` - Filtro por período
- `createTimeRangeFilter(options)` - Filtro por intervalo de tempo

**Exemplo:**
```typescript
const filterFactory = new FilterCategoryFactory(businessId)

const statusFilterRef = filterFactory.createLookupFilter({
  key: 'status',
  lookupType: 'service_status',
  label: t('services.filters.status'),
  icon: 'BadgeCheck',
  field: 'is_active',
  selection: 'single',
  valueMapper: (service: any) => service?.is_active ? 'active' : 'inactive'
})

const profileFilterRef = filterFactory.createProviderFilter({
  key: 'perfil',
  providerKey: 'user_profile',
  label: t('services.filters.profile'),
  icon: 'Services',
  field: 'role',
  searchable: true,
  searchPlaceholder: t('services.filters.searchProfiles'),
  selection: 'multiple'
})

const serviceFilterCategories = computed(() => [
  statusFilterRef.value,
  profileFilterRef.value,
  // ... outros filtros
])
```

## Boas Práticas

### 1. Nomenclatura

- **Página:** `<Entidade>Page.vue` (ex: `ServicesPage.vue`)
- **Lista:** `List<Entidade>.vue` (ex: `ListServices.vue`)
- **Formulário:** `<Entidade>Form.vue` (ex: `ServiceForm.vue`)
- **Seções:** `<Entidade><Seção>Line.vue` e `<Entidade><Seção>Form.vue`

### 2. Estrutura de Diretórios

```
resources/js/modules/<entidade>/
├── ui/
│   ├── <Entidade>Form.vue
│   ├── List<Entidade>.vue
│   └── forms/
│       ├── <Entidade>MainForm.vue
│       ├── <Entidade>MainLine.vue
│       └── ...
├── data/
│   ├── queries.ts
│   ├── keys.ts
│   └── lookups.ts
└── ...
```

### 3. Estado Reativo

- Sempre use `ref` para estado local da página
- Use `computed` para valores derivados
- Use `watch` para efeitos colaterais

### 4. Formulários

- Sempre use `useForm` do Inertia
- Expõa método `submit()` via `defineExpose`
- Use `useEditingEntity` para obter entidade
- Reset formulário quando `editingEntity` mudar

### 5. Listas

- Sempre use `useFilteredPagedList` para filtros client-side
- Use `useEntityIndex` para sincronização
- Passe `searchLive` para filtros client-side
- Passe `search` para queries no backend

### 6. Filtros

- Use `FilterCategoryFactory` para criar filtros padronizados
- Use `useFilterCounts` para exibir contadores
- Persista filtros na URL quando apropriado (`persistInUrl: true`)

### 7. Internacionalização

- Sempre use `useI18n()` e `t()` para textos
- Use chaves semânticas (ex: `services.newService`, não `services.new`)
- Mantenha chaves organizadas por contexto

## Diagnóstico da Situação Atual

### ✅ Pontos Positivos

1. **Arquitetura bem definida:** Separação clara entre componentes base, listas e formulários
2. **Reutilização:** EntityIndexPage fornece estrutura padronizada
3. **Fragmentação de formulários:** Sistema de Collapse permite formulários complexos organizados
4. **Composables bem estruturados:** Hooks reutilizáveis para lógica comum
5. **Catálogo normalizado:** Sistema de store reativo com IndexedDB

### ⚠️ Problemas Identificados

#### 1. **Submit do Modal Não Conectado**

**Problema:** O botão "Salvar" no modal não está conectado ao método `submit()` do formulário.

**Localização:** `resources/js/components/pages/EntityIndexPage.vue:140-150`

**Código atual:**
```typescript
{
  component: CreateUpdateButton,
  props: {
    label: t('common.save'),
    appearance: 'solid',
    type: 'submit',
    onClick: () => {
      // A lógica de salvar será tratada pelo handleSave no AppGlobalModal.vue
      // que chama o submit do componente do formulário.
    }
  }
}
```

**Problema:** O `onClick` está vazio e o `handleSave` no `AppGlobalModal.vue` existe mas não está sendo chamado.

**Solução proposta:**
1. Conectar o `onClick` do botão ao `handleSave` do `AppGlobalModal`
2. OU implementar submit via evento de formulário HTML quando `type="submit"`

#### 2. **AppGlobalModal.handleSave Não Utilizado**

**Problema:** O método `handleSave` existe em `AppGlobalModal.vue` mas nunca é chamado.

**Localização:** `resources/js/components/ui/AppGlobalModal.vue:65-71`

**Código atual:**
```typescript
const handleSave = () => {
  if (componentInstance.value && typeof componentInstance.value.submit === 'function') {
    componentInstance.value.submit()
  } else {
    console.warn('The modal content component does not expose a "submit" method.')
  }
}
```

**Solução:** Conectar este método ao botão de submit ou ao evento `@ok` do AppModal.

#### 3. **Duplicação de Estado editingEntity**

**Problema:** `editingEntity` é gerenciado tanto localmente na página quanto globalmente via `useEditingEntity`.

**Exemplo:**
- `ServicesPage.vue` tem `editingEntity = ref<Service | null>(null)`
- `EntityIndexPage` recebe `v-model:editingEntity`
- `ServiceForm` usa `useEditingEntity()` que gerencia estado global

**Impacto:** Possível dessincronização entre estado local e global.

**Solução proposta:**
1. Remover `editingEntity` local da página
2. Usar apenas `useEditingEntity` globalmente
3. OU sincronizar ambos via watchers (já parcialmente implementado)

#### 4. **Formulários Fragmentados: Inconsistência de Props**

**Problema:** Componentes de seção recebem `modelValue` mas o Collapse também recebe `v-model`, criando possível confusão.

**Localização:** `resources/js/modules/services/ui/ServiceForm.vue:3`

**Código atual:**
```vue
<Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
```

**Observação:** O `v-model="form"` passa o form completo para o Collapse, que então propaga para os componentes filhos via `modelValue`. Isso funciona, mas pode ser confuso.

**Recomendação:** Documentar claramente este padrão ou considerar passar `form` como prop nomeada.

#### 5. **ServiceProfessionalsLine: Dados Hardcoded**

**Problema:** O componente exibe dados hardcoded em vez de dados reais.

**Localização:** `resources/js/modules/services/ui/forms/ServiceProfessionalsLine.vue:5`

**Código atual:**
```vue
<div class="flex-auto flex justify-end text-right -mb-[5px] -mt-[5px] mr-[10px] !hidden md:!block">
   Dra Priscila, Dra. Joana e Dra. Ana
</div>
```

**Solução:** Implementar lógica para exibir profissionais reais do formulário.

#### 6. **ServiceRecommendationsLine: Uso de i18n Direto**

**Problema:** Uso de `$t()` em template em vez de `t()` do composable.

**Localização:** `resources/js/modules/services/ui/forms/ServiceRecommendationsLine.vue:7-11`

**Código atual:**
```vue
{{$t('Commons.text.recomendacoes_pre_sessao')}}
```

**Recomendação:** Usar `useI18n()` e `t()` no script para consistência.

#### 7. **EntityIndexPage: Footer Infos Hardcoded**

**Problema:** Footer do AppShell tem informações hardcoded de exemplo.

**Localização:** `resources/js/components/pages/EntityIndexPage.vue:7-12`

**Código atual:**
```vue
:footerInfos="[
  { label: '100 totais', value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
  { label: '20 frequentes', value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
  // ...
]"
```

**Solução:** Remover ou tornar configurável via props.

#### 8. **Falta de Validação de Formulário no Submit**

**Problema:** Não há validação explícita antes do submit no ServiceForm.

**Observação:** O Inertia `useForm` já faz validação no backend, mas seria bom ter validação client-side também.

**Recomendação:** Adicionar validação client-side usando zod ou similar antes do submit.

#### 9. **Método openFormModal Duplicado**

**Problema:** `EntityIndexPage` expõe `openFormModal` e `openEditModal`, mas `openEditModal` apenas chama `openFormModal`.

**Localização:** `resources/js/components/pages/EntityIndexPage.vue:156-158`

**Código atual:**
```typescript
const openEditModal = (entity: any) => {
  openFormModal(entity)
}
```

**Observação:** Isso não é necessariamente um problema, mas pode ser simplificado removendo `openEditModal` e usando sempre `openFormModal`.

#### 10. **Falta de Feedback Visual no Submit**

**Problema:** Não há loading state visível durante o submit do formulário.

**Observação:** O `useForm` do Inertia tem `processing`, mas não está sendo exibido no formulário.

**Recomendação:** Adicionar indicador de loading no botão de submit.

### 📋 Checklist de Melhorias Necessárias

- [ ] Conectar submit do modal ao método do formulário
- [ ] Remover ou conectar `handleSave` do AppGlobalModal
- [ ] Unificar gerenciamento de `editingEntity` (local vs global)
- [ ] Corrigir dados hardcoded em ServiceProfessionalsLine
- [ ] Padronizar uso de i18n (usar composable)
- [ ] Remover ou tornar configurável footerInfos do EntityIndexPage
- [ ] Adicionar validação client-side nos formulários
- [ ] Adicionar feedback visual de loading no submit
- [ ] Documentar padrão de formulários fragmentados
- [ ] Adicionar testes para fluxo completo de criação/edição

### 🔄 Fluxos que Precisam de Atenção

1. **Submit do Modal:** Fluxo incompleto entre botão → handleSave → submit do formulário
2. **Sincronização editingEntity:** Duplicação entre estado local e global
3. **Reset de Formulário:** Garantir que formulário seja limpo corretamente após submit

---

**Última atualização:** Dezembro 2024

