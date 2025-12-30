---
type: task-feature
title: Task 20251228 - Implementar UserExpandedCard
subtitle: Componente de Detalhes da Linha
description: Criação do componente visual para exibir detalhes do usuário na expansão da lista.
author: AI Agent
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228

# ✅ Task: 20251228 - Implementar UserExpandedCard

**Implementar o componente visual que exibe detalhes extras do usuário ao expandir a linha da tabela.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI Agent
>
> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Média-yellow?style=flat-square)

---

> 🔗 **Relacionados**: [Users Page Doc](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Atualmente, a funcionalidade de expandir a linha na lista de usuários (`ListUsers.vue`) exibe um placeholder "TODO: UserExpandedCard".
Precisamos criar o componente real `UserExpandedCard.vue` que mostre informações detalhadas do usuário, como Data de Criação, Último Acesso (mockado por enquanto) e um resumo de permissões.

> [!TIP]
> **Contexto de Negócio**: Permite que o administrador veja detalhes rápidos sem perder o contexto da lista ou abrir um modal de edição.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [x] Componente `UserExpandedCard.vue` criado em `resources/js/modules/users/ui/`.
- [x] Componente integrado ao slot `#item-expanded` do `ListUsers.vue`.
- [x] Layout responsivo e alinhado com o design system (Tailwind v4).
- [x] Exibição de dados do objeto `user` (passado via prop).

## 🛠 Plano de Implementação

### 1. Frontend (Vue.js)
- [x] **Componente**: Criar `UserExpandedCard.vue`.
    - Props: `user` (User).
    - Conteúdo: Grid com ID, Data de Criação, Email verificado, e badges de Roles.
- [x] **Integração**: Atualizar `ListUsers.vue` para importar e usar o componente.

### 2. Validação Final
- [x] **Teste Manual**: Expandir/Colapsar linhas e verificar renderização.

## ❓ Dúvidas & Riscos

*   **Q**: Temos dados de "Último Acesso"?
    *   **A**: Ainda não no objeto User padrão. Exibir apenas "Criado em" por enquanto.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Users Page Doc](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)**: Seção 5 (Detalhes do Usuário).
