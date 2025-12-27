---
title: Templates de Página
subtitle: Estruturas padrão para CRUD
description: Componentes de alto nível que padronizam páginas de Listagem e Formulário.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Page Templates

# 📄 Templates de Página

**Componentes de layout "full-page" que aceleram drasticamente a criação de telas CRUD padrão.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

Estes componentes encapsulam `AppShell`, `PageHeader`, `FlashMessages` e a estrutura de grid padrão, permitindo que o desenvolvedor foque apenas no conteúdo específico da entidade.

---

## 1. 📋 EntityIndexPage

Template para **listagens** de registros. Gerencia automaticamente o layout da tabela, filtros e cabeçalho.

### Estrutura
*   **Header**: Título, breadcrumbs e botão "Novo".
*   **Sidebar**: Espaço opcional para filtros laterais.
*   **Content**: Área principal para a tabela ou lista de cards.

### Exemplo de Uso
```vue
<template>
  <EntityIndexPage 
    title="Pacientes" 
    :breadcrumbs="[{ label: 'Cadastros' }, { label: 'Pacientes' }]"
  >
    <!-- Botões de Ação no Header -->
    <template #actions>
      <GlobalButton label="Exportar" icon="Download" @click="exportData" />
      <GlobalButton label="Novo Paciente" to="/patients/create" type="primary" icon="Plus" />
    </template>

    <!-- Área de Filtros (Sidebar ou Topo) -->
    <template #filters>
      <FieldInput v-model="filters.search" placeholder="Buscar por nome..." />
      <FieldSelect v-model="filters.status" label="Status" :options="statusOptions" />
    </template>

    <!-- Conteúdo Principal (Tabela) -->
    <a-table :dataSource="patients" :columns="columns" />
  </EntityIndexPage>
</template>
```

### Props
| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `title` | `String` | - | Título principal da página. |
| `breadcrumbs` | `Array` | `[]` | Caminho de navegação. |
| `loading` | `Boolean` | `false` | Exibe skeleton loading geral. |

---

## 2. 📝 EntityFormPage

Template para **criação e edição** de registros.

### Estrutura
*   **Header**: Título, botão de "Voltar" e status do registro.
*   **Body**: Container centralizado (ou grid) para os campos do formulário.
*   **Footer** (Sticky): Barra flutuante com botões "Salvar" e "Cancelar".

### Exemplo de Uso
```vue
<template>
  <EntityFormPage 
    :title="isEditing ? 'Editar Paciente' : 'Novo Paciente'"
    :loading="form.processing"
    @save="submit"
    @cancel="goBack"
  >
    <!-- Campos do Formulário -->
    <div class="grid grid-cols-2 gap-4">
      <FieldInput label="Nome" v-model="form.name" />
      <FieldInput label="Email" v-model="form.email" />
    </div>

    <!-- Sidebar de Metadados (Opcional) -->
    <template #sidebar>
      <Card title="Auditoria">
        <p>Criado em: {{ form.created_at }}</p>
      </Card>
    </template>
  </EntityFormPage>
</template>
```

### Props
| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `title` | `String` | - | Título da página. |
| `loading` | `Boolean` | `false` | Estado de loading do botão Salvar. |
| `stickyFooter` | `Boolean` | `true` | Fixa a barra de ações no rodapé. |
| `hideDelete` | `Boolean` | `false` | Esconde botão de excluir (se em edição). |

### Eventos
*   `@save`: Disparado ao clicar em Salvar.
*   `@cancel`: Disparado ao clicar em Cancelar/Voltar.
*   `@delete`: Disparado ao confirmar a exclusão.
