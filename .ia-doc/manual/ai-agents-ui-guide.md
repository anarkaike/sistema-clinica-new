# 🤖 Guia de Estilização e Componentização para Agentes de IA

**Diretrizes obrigatórias para assistentes de IA gerarem interfaces consistentes e funcionais.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Responsável**: Frontend Lead
>
> ![Status](https://img.shields.io/badge/Status-Mandatório-red?style=flat-square)
> ![Stack](https://img.shields.io/badge/Stack-Vue3_AntD_Tailwind-blue?style=flat-square)

---

> 🔗 **Relacionados**: 
> *   [Manual Técnico](../40--tech-manual/README.md)
> *   [Estrutura de Módulos](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)
>
> 📑 **Índice**: [Princípios](#-princípios-fundamentais) • [Stack](#-stack-atual) • [Estrutura](#-estrutura-de-pastas) • [Componentes](#-componentes-mandatórios)

## 📐 Princípios Fundamentais

1.  **Domain-Driven UI**: A interface pertence ao módulo. Crie telas e formulários dentro de `resources/js/modules/{domain}/ui`, não em pastas genéricas.
2.  **Ant Design Vue First**: Use Ant Design (`ant-design-vue`) para comportamento e componentes complexos (Tabelas, Tabs, Steps).
3.  **Tailwind Layout**: Use Tailwind v4 APENAS para layout (`flex`, `grid`), espaçamento (`p-*`, `m-*`) e tipografia. Não sobrescreva estilos do AntD com CSS, use o tema.
4.  **Wrappers Obrigatórios**: **NUNCA** use primitivos do AntD (`a-input`, `a-select`, `a-modal`) diretamente nas páginas. Use nossos wrappers (`FieldInput`, `FieldSelect`, `AppModal`).
5.  **Offline-Ready**: Prefira carregar dados via Stores do Pinia (Catalog Pattern) em vez de queries diretas na UI.

## 🛠 Stack Atual

*   **Framework**: Vue 3 (Composition API) + Inertia.js.
*   **UI Library**: Ant Design Vue v4.
*   **CSS Engine**: Tailwind CSS v4.
*   **Icons**: Lucide Vue Next (via wrapper `<Icon />`).
*   **Forms**: Vee-Validate + Zod.
*   **State**: Pinia + TanStack Query.

## 📂 Estrutura de Pastas

A organização do frontend segue o padrão de módulos.

| Caminho | Responsabilidade |
| :--- | :--- |
| `resources/js/modules/{domain}/ui/` | **SEU LUGAR FAVORITO**. Componentes de domínio (Forms, Listas, Telas). Ex: `PatientForm.vue`. |
| `resources/js/components/ui/` | Wrappers genéricos e átomos. Ex: `AppModal.vue`, `Badge.vue`, `Button.vue`. |
| `resources/js/components/forms/` | Inputs e controles de formulário. Ex: `FieldInput.vue`, `FieldSelect.vue`. |
| `resources/js/components/lists/` | Padrões de listagem. Ex: `ListCard.vue`, `ExpandableList.vue`. |
| `resources/js/Pages/` | Apenas entrypoints do Inertia que importam os componentes do módulo. |

## 🧩 Componentes Mandatórios

Para garantir consistência, use **apenas** estes componentes:

### 1. Formulários (`components/forms`)

Não use `<input>` ou `<a-input>`. Use os `Field*`:

*   **Texto/Numérico**: `<FieldInput name="email" label="E-mail" />`
    *   Suporta types: `text`, `money`, `cpf`, `cnpj`, `phone`, `color`, `date`.
*   **Seleção**: `<FieldSelect name="role_id" :options="roles" />`
*   **Upload**: `<FieldUpload name="avatar" />`
*   **Toggle**: `<FieldToggle name="is_active" />`

> **Nota**: Todos os `Field*` já integram label, erro de validação e layout padrão.

### 2. Modais e Drawers (`components/ui`)

Use `<AppModal>` para tudo. Ele decide se renderiza Modal ou Drawer baseado em props ou viewport.

```vue
<AppModal 
  v-model:open="isOpen" 
  title="Novo Usuário" 
  :isDrawer="true" 
  width="600px"
>
  <UserForm @success="isOpen = false" />
</AppModal>
```

### 3. Listagens (`components/lists`)

Para listas de entidades, use o padrão de Cards ou Tabela:

```vue
<ListCard 
  :items="users" 
  :loading="isLoading"
>
  <template #item="{ item }">
    <ListEntityItem 
      :title="item.name" 
      :description="item.email"
      :avatar="item.avatar_url"
    />
  </template>
</ListCard>
```

### 4. Ícones

Use o componente global `<Icon />`:

```vue
<Icon name="users" class="w-5 h-5 text-gray-500" />
```

## 🎨 Estilização e Temas

*   **Cores**: Use as classes do Tailwind (`text-primary-500`, `bg-white`).
*   **Dark Mode**: O Tailwind v4 cuida disso. Use `dark:bg-slate-900` se necessário, mas os componentes base já tratam isso.
*   **Overrides**: Se precisar alterar um componente AntD, faça via `:deep()` com muito cuidado, ou preferencialmente altere o token no `ConfigProvider` global.

## 🚫 Proibições (O que NÃO fazer)

1.  ❌ **Shadcn UI / Flowbite JS**: Não use componentes dessas bibliotecas. Use Ant Design Vue.
2.  ❌ **Logica no Template**: Evite `v-if` complexos. Mova para `computed`.
3.  ❌ **Hardcode de Texto**: Use sempre `$t('key')` ou `v-t="'key'"`.
4.  ❌ **Chamadas de API na UI**: Não faça `axios.get()` dentro do componente. Use os hooks em `modules/{domain}/data/queries.ts`.
5.  ❌ **Props Drilling**: Use Stores do Pinia para compartilhar estado complexo.

## 💻 Exemplo de Tela (Padrão Ouro)

```vue
<!-- resources/js/modules/users/ui/ListUsers.vue -->
<script setup lang="ts">
import { ref } from 'vue';
import { useUsersStore } from '../catalog/users.store';
import { ListCard, ListEntityItem } from '@/components/lists';
import { AppModal } from '@/components/ui';
import UserForm from './UserForm.vue';
import { Icon } from '@/components/ui';

const store = useUsersStore();
const showForm = ref(false);
</script>

<template>
  <div class="p-6">
    <!-- Header com Tailwind -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-slate-800 dark:text-white">
        {{ $t('users.title') }}
      </h1>
      <a-button type="primary" @click="showForm = true">
        <template #icon><Icon name="plus" /></template>
        {{ $t('common.add') }}
      </a-button>
    </div>

    <!-- Lista Padronizada -->
    <ListCard :items="store.getAll" :loading="store.loading">
      <template #item="{ item }">
        <ListEntityItem 
          :title="item.name" 
          :description="item.email" 
        />
      </template>
    </ListCard>

    <!-- Modal Inteligente -->
    <AppModal v-model:open="showForm" :title="$t('users.new')">
      <UserForm @success="showForm = false" />
    </AppModal>
  </div>
</template>
```
