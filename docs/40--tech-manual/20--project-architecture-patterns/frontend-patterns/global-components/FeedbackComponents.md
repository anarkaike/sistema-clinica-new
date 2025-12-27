---
title: Componentes de Feedback
subtitle: Alertas, Badges e Estados Vazios
description: Elementos visuais para comunicar status e feedback ao usuário.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Feedback Components

# 📢 Componentes de Feedback

**Componentes projetados para comunicar estados do sistema, notificações e atributos de status.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

## 1. 🚨 Alert

Componente para exibir mensagens de aviso, sucesso, erro ou informação em destaque na página.

### Variantes
*   **Success**: Fundo verde, usado para confirmações.
*   **Error**: Fundo vermelho, usado para erros de validação ou falhas.
*   **Info/Warning**: (Se suportado) Para avisos gerais.

```vue
<Alert variant="success">
  Operação realizada com sucesso!
</Alert>

<Alert variant="error">
  <p class="font-bold">Erro ao salvar:</p>
  <ul class="list-disc ml-4">
    <li>O campo nome é obrigatório.</li>
  </ul>
</Alert>
```

### Props
| Prop | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `variant` | `'success' \| 'error'` | - | Define o estilo visual (cor e borda). |

---

## 2. 🏷️ Badge

Componente para exibir status, contadores ou categorias curtas (tags).

### Uso Comum
*   Status de entidades (Ativo/Inativo, Pendente/Pago).
*   Contadores em ícones (NotificationBell).
*   Categorias (Tags).

```vue
<!-- Badge de Status -->
<Badge variant="success">Ativo</Badge>
<Badge variant="danger">Inativo</Badge>
<Badge variant="warning">Pendente</Badge>

<!-- Badge Numérico (Contador) -->
<Badge count="5" />
```

---

## 3. 📉 EmptyState (Conceitual)

Embora não tenhamos um componente `EmptyState.vue` dedicado na raiz, o padrão para listas vazias é usar um container centralizado com ícone e texto cinza.

```vue
<div v-if="items.length === 0" class="text-center py-12 text-gray-500">
  <Icon name="Inbox" class="w-12 h-12 mx-auto mb-2 opacity-50" />
  <p>Nenhum registro encontrado.</p>
</div>
```
