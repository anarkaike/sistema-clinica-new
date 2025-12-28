---
title: Task 20251228 - Testes de Frontend (Users)
subtitle: Sub-tarefa de Cobertura de Testes
description: Garantir cobertura de Unit/Component Tests para componentes Vue de usuários.
author: AI Agent
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 (Frontend)

# ✅ Task: 20251228 - Testes de Frontend (Users)

**Garantir que componentes Vue funcionem isoladamente.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI Agent
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Medium-yellow?style=flat-square)

---

> 🔗 **Tarefa Pai**: [TASK-20251228-users-page-full-coverage](./TASK-20251228-users-page-full-coverage.md)

## 🎯 Objetivos / Acceptance Criteria

- [ ] `ListUsers.spec.ts`: Testar renderização da tabela, slot expanded, emissão de eventos.
- [ ] `UserExpandedCard.spec.ts`: Testar exibição correta das props, formatação de data.
- [ ] `UserForm.spec.ts`: Testar validação de formulário (se aplicável como componente isolado).

## 🛠 Plano de Implementação

### 1. Setup
- [ ] Verificar configuração do Vitest para componentes Vue.

### 2. Implementação
- [ ] Criar `UserExpandedCard.spec.ts` em `resources/js/modules/users/ui/__tests__/`.
- [ ] Atualizar `ListUsers.spec.ts` para testar a integração do slot (shallowMount).

## 🔗 Veja Também
*   [Users Page SSOT](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)
