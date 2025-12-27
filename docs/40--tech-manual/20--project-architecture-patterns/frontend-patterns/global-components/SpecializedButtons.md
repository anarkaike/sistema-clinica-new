---
title: Botões Especializados
subtitle: Variações de GlobalButton
description: Botões pré-configurados para ações comuns como Filtros, Datas e CRUD.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Specialized Buttons

# 🎛️ Botões Especializados

**Wrappers sobre o `GlobalButton` configurados para tarefas repetitivas.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Estável-success?style=flat-square)

---

> 💡 **Nota**: Todos estes botões aceitam as props padrão do `GlobalButton` (loading, disabled, tooltip), além de suas props específicas.

---

## 1. 🌪️ FiltersButton

Botão que controla a exibição de painéis de filtro. Geralmente usado no topo de listagens.

### Funcionalidades
*   Ícone de filtro.
*   Contador de filtros ativos (Badge).
*   Estado "Ativo" (cor primária) quando há filtros aplicados.

```vue
<FiltersButton 
  :count="activeFiltersCount" 
  @click="toggleFilters" 
/>
```

---

## 2. 📅 DatePickerButton / PeriodPickerButton

Botão que, ao clicar, abre um popover com um calendário para seleção de data ou período.

*   **`DatePickerButton`**: Seleciona um dia único.
*   **`PeriodPickerButton`**: Seleciona um range (Início - Fim) ou atalhos ("Hoje", "Esta Semana", "Este Mês").

### Exemplo
```vue
<PeriodPickerButton 
  v-model:start="filters.start_date"
  v-model:end="filters.end_date"
/>
```

---

## 3. ➕ CreateUpdateButton

Botão inteligente que alterna entre "Criar" e "Atualizar" baseado no contexto (se há um ID presente).

*   **Create**: Verde/Primário, Ícone Plus.
*   **Update**: Azul/Secundário, Ícone Save.

```vue
<CreateUpdateButton :is-editing="!!form.id" @click="submit" />
```

---

## 4. 🗑️ DeleteConfirmButton

Wrapper de conveniência para botões de exclusão. Já vem configurado com:
*   Cor `danger` (vermelho).
*   Ícone `Trash`.
*   Confirmação (`confirm=true`) ativada por padrão.

```vue
<DeleteConfirmButton @confirm="deleteItem" />
```

---

## 5. 👁️ ViewButton / EditButton

Botões pequenos (icon-only ou text) padronizados para ações em tabelas (`ListCard`).

*   **`ViewButton`**: Ícone Eye, cor neutra.
*   **`EditButton`**: Ícone Pencil, cor azul/laranja.

```vue
<div class="flex gap-2">
  <ViewButton @click="view(item)" />
  <EditButton @click="edit(item)" />
</div>
```
