# Componentes Reutilizáveis

> 📚 **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Guia de Adição de Entidades](../guia-adicao-entidade.md) - Exemplos de uso
> - [Guia UI para Agentes](../guia-ui-agentes.md) - Diretrizes de estilização

## Visão Geral

O sistema possui componentes Vue reutilizáveis que padronizam a estrutura de páginas e listas, reduzindo duplicação de código e garantindo consistência visual.

## Componentes Principais

### 1. EntityIndexPage

**Arquivo:** `resources/js/components/pages/EntityIndexPage.vue`

**Propósito:** Página base para listagens de entidades com busca, paginação e sincronização.

#### Props

```typescript
interface Props {
  title: string
  subtitle?: string
  pages?: PaginationMeta
  lastSyncLabel?: string
  lastSyncText?: string
  syncing?: boolean
  onSyncNow?: () => void
  searchPlaceholder?: string
  search?: string
  page?: number
  pageSize?: number
  filters?: Record<string, any>
}
```

#### Slots

- **`header-actions`**: Ações no cabeçalho (ex: botão "Novo")
- **`toolbar`**: Barra de ferramentas (ex: filtros)
- **`default`**: Conteúdo principal (lista)

#### Exemplo de Uso

```vue
<template>
  <EntityIndexPage
    title="Serviços"
    subtitle="Gerencie seus serviços"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    searchPlaceholder="Buscar serviços..."
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #header-actions>
      <CreateUpdateButton label="Novo Serviço" icon="Plus" />
    </template>
    
    <template #toolbar>
      <FiltersButton 
        :categories="serviceFilterCategories" 
        v-model:modelValue="filters" 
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
      />
    </template>
  </EntityIndexPage>
</template>
```

### 2. EntityFormPage

**Arquivo:** `resources/js/components/pages/EntityFormPage.vue`

**Propósito:** Página base para formulários Create/Edit com cabeçalho, alerts e ações padrão.

#### Props

```typescript
interface Props {
  title: string
  subtitle?: string
  saving?: boolean
  success?: boolean
  error?: string | null
  submitLabel?: string
  submitIcon?: string
  cancelLabel?: string
  cancelIcon?: string
  onSubmit?: () => void
  onCancel?: () => void
}
```

#### Slots

- **`fields`**: Campos do formulário

#### Exemplo de Uso

```vue
<template>
  <EntityFormPage
    title="Editar Serviço"
    subtitle="Atualizar dados do serviço"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm">Nome</label>
        <input v-model="form.name" class="mt-1 w-full h-10 rounded border px-3" />
      </div>
      <div>
        <label class="block text-sm">Descrição</label>
        <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border px-3" />
      </div>
    </template>
  </EntityFormPage>
</template>
```

### 3. ListEntityItem

**Arquivo:** `resources/js/components/lists/ListEntityItem.vue`

**Propósito:** Item padrão de lista com avatar inicial, título, subtítulo e ações.

#### Props

```typescript
interface Props {
  title: string
  subtitle?: string
  avatar?: string
  avatarInitials?: string
  actions?: Component[]
  expanded?: boolean
  disabled?: boolean
  loading?: boolean
}
```

#### Exemplo de Uso

```vue
<template>
  <ListEntityItem
    :title="service.name"
    :subtitle="service.description"
    :avatar-initials="service.name.charAt(0)"
  >
    <template #actions>
      <EditButton :to="`/services/${service.id}/edit`" />
      <DeleteButton @click="handleDelete(service.id)" />
    </template>
  </ListEntityItem>
</template>
```

## Componentes de Formulário

### FieldSelect

**Arquivo:** `resources/js/components/forms/FieldSelect.vue`

Componente de select com suporte a lookups:

```vue
<FieldSelect
  v-model:value="form.status"
  type="select"
  :options="statusOptions"
  placeholder="Selecione o status"
/>
```

### FieldInput

**Arquivo:** `resources/js/components/forms/FieldInput.vue`

Input padronizado:

```vue
<FieldInput
  v-model:value="form.name"
  type="text"
  placeholder="Nome do serviço"
/>
```

### FieldToggle

**Arquivo:** `resources/js/components/forms/FieldToggle.vue`

Toggle/switch:

```vue
<FieldToggle
  v-model:value="form.is_active"
  label="Ativo"
/>
```

## Componentes de UI

### Alert

**Arquivo:** `resources/js/components/ui/Alert.vue`

Feedback visual padronizado:

```vue
<Alert type="success" message="Serviço criado com sucesso!" />
<Alert type="error" :message="error" />
```

### Card

**Arquivo:** `resources/js/components/ui/Card.vue`

Card padronizado:

```vue
<Card title="Título" subtitle="Subtítulo">
  Conteúdo do card
</Card>
```

## Boas Práticas

### 1. Sempre Usar Componentes Base

✅ **Bom:**
```vue
<EntityIndexPage ...>
```

❌ **Ruim:**
```vue
<!-- Criar estrutura manualmente -->
<div class="page-header">...</div>
<div class="search-bar">...</div>
```

### 2. Usar Slots para Customização

✅ **Bom:**
```vue
<EntityIndexPage>
  <template #header-actions>
    <!-- Ações customizadas -->
  </template>
</EntityIndexPage>
```

### 3. Manter Consistência Visual

✅ **Bom:**
```vue
<!-- Usar mesmos componentes em todas as páginas -->
<EntityIndexPage ...>
<EntityFormPage ...>
```

## Referências

- **EntityIndexPage**: `resources/js/components/pages/EntityIndexPage.vue`
- **EntityFormPage**: `resources/js/components/pages/EntityFormPage.vue`
- **ListEntityItem**: `resources/js/components/lists/ListEntityItem.vue`

---

**Última atualização**: 2025-01-XX
