---
title: Selects Especializados
subtitle: Buscas de Entidades
description: Componentes de seleção pré-configurados para buscar Usuários, Serviços e outras entidades.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Specialized Selects

# 🔍 Selects Especializados

**Wrappers inteligentes do `FieldSelect` que já vêm conectados à API para buscar entidades comuns.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

Estes componentes eliminam a necessidade de buscar dados manualmente no `onMounted` de cada página. Eles usam **TanStack Query** internamente para cache e gestão de estado.

---

## 1. 👥 UserSelect

Busca usuários ou profissionais no sistema.

### Recursos
*   **Avatar**: Renderiza a foto do usuário nas opções e na seleção.
*   **Filtros**: Permite filtrar por `role` (ex: apenas médicos).
*   **Debounce**: Busca no servidor enquanto digita.

```vue
<!-- Selecionar qualquer usuário -->
<UserSelect v-model="form.user_id" label="Responsável" />

<!-- Selecionar apenas Médicos -->
<UserSelect 
  v-model="form.doctor_id" 
  label="Médico" 
  role="doctor" 
  :multiple="false"
/>
```

---

## 2. 🩺 ServiceSelect

Busca serviços, procedimentos ou exames.

### Recursos
*   **Categorias**: Pode agrupar opções por categoria de serviço.
*   **Preço**: Pode exibir o preço estimado ao lado do nome.

```vue
<ServiceSelect 
  v-model="appointment.service_id" 
  label="Procedimento" 
  placeholder="Busque por nome ou código..."
/>
```

---

## 3. ➕ ServiceSelectWithAdd

Variação poderosa do `ServiceSelect` que permite **criar um novo serviço** on-the-fly sem sair da tela atual.

### Fluxo
1.  Usuário digita "Consulta Nutricional".
2.  Se não encontrar, aparece opção "Criar 'Consulta Nutricional'".
3.  Abre um `AppModal` com o formulário simplificado de Serviço.
4.  Ao salvar, o novo serviço é selecionado automaticamente no dropdown.

### Uso
Ideal para telas de agendamento rápido ou orçamentos.

```vue
<ServiceSelectWithAdd 
  v-model="item.service_id" 
  label="Serviço"
  @created="handleNewService"
/>
```

---

## 4. 🏢 BusinessUnitSelect

Seletor de Unidades de Negócio (Clínicas/Filiais).

*   Respeita as permissões do usuário logado (só mostra unidades que ele tem acesso).

```vue
<BusinessUnitSelect v-model="filters.unit_id" />
```
