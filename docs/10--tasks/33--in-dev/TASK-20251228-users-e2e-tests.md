---
title: Task 20251228 - Testes E2E (Users)
subtitle: Sub-tarefa de Cobertura de Testes
description: Garantir cobertura de fluxos completos de usuário com Playwright.
author: AI Agent
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 (E2E)

# ✅ Task: 20251228 - Testes E2E (Users)

**Simular o comportamento real do usuário na gestão de usuários.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI Agent
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-High-red?style=flat-square)

---

> 🔗 **Tarefa Pai**: [TASK-20251228-users-page-full-coverage](./TASK-20251228-users-page-full-coverage.md)

## 🎯 Objetivos / Acceptance Criteria

- [ ] Criar spec `tests/playwright/users/users-crud.spec.ts`.
- [ ] Cenário: Listar usuários (verificar presença na tabela).
- [ ] Cenário: Criar usuário (preencher form, salvar, verificar na lista).
- [ ] Cenário: Expandir usuário (verificar detalhes do `UserExpandedCard`).
- [ ] Cenário: Filtrar usuários (usar filtros avançados).

## 🛠 Plano de Implementação

### 1. Page Objects
- [ ] Verificar se `tests/playwright/page-objects/UsersPage.ts` está completo.

### 2. Scenarios
- [ ] Implementar teste de CRUD completo.
- [ ] Implementar teste de visualização expandida.

## 🔗 Veja Também
*   [Users Page SSOT](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)
