---
title: Task 20251228 - Testes de Backend (Users)
subtitle: Sub-tarefa de Cobertura de Testes
description: Garantir cobertura de Feature Tests para API de usuários.
author: AI Agent
status: in_progress
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 (Backend)

# ✅ Task: 20251228 - Testes de Backend (Users)

**Garantir que todos os endpoints da API de usuários estejam cobertos.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI Agent
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-High-red?style=flat-square)

---

> 🔗 **Tarefa Pai**: [TASK-20251228-users-page-full-coverage](./TASK-20251228-users-page-full-coverage.md)

## 🎯 Objetivos / Acceptance Criteria

- [ ] `UsersListTest.php`: Cobrir filtros, busca, ordenação e paginação.
- [ ] `UserControllerCreateTest.php`: Cobrir validação, criação com sucesso, erro de duplicidade.
- [ ] `UserControllerUpdateTest.php`: Cobrir atualização de dados, permissões.
- [ ] `UserControllerDeleteTest.php`: Cobrir soft delete.

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Executar testes existentes para verificar cobertura atual.
- [ ] Identificar cenários faltantes (ex: filtros combinados).

### 2. Implementação
- [ ] Adicionar casos de teste para filtros avançados em `UsersListTest.php`.
- [ ] Adicionar verificação de payload JSON exato onde crítico.

## 🔗 Veja Também
*   [Users Page SSOT](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/users-page.md)
