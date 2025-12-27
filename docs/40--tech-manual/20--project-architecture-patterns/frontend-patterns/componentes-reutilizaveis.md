---
title: Componentes Reutilizáveis
subtitle: Biblioteca de Componentes UI e Layouts
description: Guia de componentes reutilizáveis, Shadcn UI e layouts do sistema.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > Componentes

# 🧩 Componentes Reutilizáveis

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Biblioteca de componentes UI, layouts e padrões de interface.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Estrutura de Módulos](estrutura-modulos.md) • [Entities](../../../40--entities/00--getting-started.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [UI Kit](#-ui-kit) • [Layouts](#-layouts)

## 🔭 Visão Geral

O sistema possui uma biblioteca rica de componentes Vue reutilizáveis que padronizam a interface e reduzem a duplicação de código.

## Layouts de Página

### 1. EntityIndexPage

**Arquivo:** `resources/js/components/pages/EntityIndexPage.vue`

**Propósito:** Wrapper padrão para todas as telas de listagem. Gerencia layout, título, paginação e status de sincronização.

**Uso:**
```vue
<EntityIndexPage
  title="Serviços"
  :pages="pages"
  :onSyncNow="onSyncNow"
  v-model:search="search"
>
  <template #header-actions>
    <CreateUpdateButton @click="create" />
  </template>
  
  <template #toolbar>
    <FiltersButton :categories="categories" v-model="filters" />
  </template>

  <template #default>
    <!-- Componente de lista do módulo -->
    <ListServices ... />
  </template>
</EntityIndexPage>
```

### 2. EntityFormPage

**Arquivo:** `resources/js/components/pages/EntityFormPage.vue`

**Propósito:** Wrapper para formulários de criação/edição.

## Botões Comuns

Localizados em `resources/js/components/ui/buttons/`.

| Componente | Propósito | Exemplo |
|------------|-----------|---------|
| `CreateUpdateButton` | Botão primário para criar ou salvar (muda texto/ícone baseado no contexto) | `<CreateUpdateButton label="Novo" />` |
| `FiltersButton` | Botão que abre drawer de filtros avançados | `<FiltersButton :categories="cats" v-model="filters" />` |
| `DeleteConfirmButton` | Botão de delete com popover de confirmação integrado | `<DeleteConfirmButton @confirm="remove" />` |
| `GlobalButton` | Botão base estilizado com suporte a ícones e variantes | `<GlobalButton icon="Save">Salvar</GlobalButton>` |

## UI Components

Localizados em `resources/js/components/ui/`.

- **AppModal**: Modal padrão do sistema (`<AppModal v-model="isOpen">`).
- **Card**: Container padrão com header e slots (`<Card title="Dados">`).
- **Badge**: Indicadores de status (`<Badge variant="success">Ativo</Badge>`).

## Composables de Lista

### useEntityIndex

**Arquivo:** `resources/js/common/lists/useEntityIndex.ts`

Helper que conecta o Catalog Store com a Página de Listagem, fornecendo:
- Cálculo de paginação (`pages`)
- Label de última sincronização (`lastSyncLabel`)
- Função de resync manual (`onSyncNow`)

**Uso:**
```typescript
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId, 
  store, 
  keys, 
  resyncFn, 
  { searchRef, pageRef, pageSizeRef, filtersRef }
)
```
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
