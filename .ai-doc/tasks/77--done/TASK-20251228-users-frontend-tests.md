---
type: task-feature
title: Task 20251228 - Testes de Frontend (Users)
subtitle: Sub-tarefa de Cobertura de Testes
description: Garantir cobertura de Unit/Component Tests para componentes Vue de usuários.
author: AI Agent
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 (Frontend)

# ✅ Task: 20251228 - Testes de Frontend (Users)

**Garantir que componentes Vue funcionem isoladamente.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-NARUTO
>
> ![Status](https://img.shields.io/badge/Status-Completed-green?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Medium-yellow?style=flat-square)

---

> 🔗 **Tarefa Pai**: [TASK-20251228-users-page-full-coverage](./TASK-20251228-users-page-full-coverage.md)

## 📚 Contexto
Garantir a estabilidade e corretude dos componentes visuais e lógicos da interface de usuários, prevenindo regressões visuais e funcionais.

## 🎯 Objetivos / Acceptance Criteria

- [x] `ListUsers.spec.ts`: Testar renderização da tabela, slot expanded, emissão de eventos.
- [x] `UserExpandedCard.spec.ts`: Testar exibição correta das props, formatação de data.
- [x] `UserForm.spec.ts`: Testar validação de formulário (se aplicável como componente isolado).

## 🛠 Plano de Implementação

### 1. Setup
- [x] Verificar configuração do Vitest para componentes Vue.

### 2. Implementação
- [x] Criar `UserExpandedCard.spec.ts` em `resources/js/modules/users/ui/__tests__/`.
- [x] Atualizar `ListUsers.spec.ts` para testar a integração do slot (shallowMount).
- [x] Corrigir mocks e validações em `UserForm.spec.ts` (Fixed `storeToRefs` issue and mock paths).


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também
*   [Users Page SSOT](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)
