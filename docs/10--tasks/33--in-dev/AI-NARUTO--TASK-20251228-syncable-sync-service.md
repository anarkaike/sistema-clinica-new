---
type: task-feature
title: Task 20251228 - Extrair SyncService para sincronização com Services
subtitle: Substituir uso direto de Model::query() pelo padrão Service
description: Refatorar SyncableController para delegar sincronização a um SyncService dedicado com suporte a repositories e validações de tenant.
author: AI-NARUTO
status: in_progress
---

> **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 - Extrair SyncService para sincronização com Services

# **Task: 20251228 - Extrair SyncService para sincronização com Services**

**Refatorar os controllers que usam o trait `SyncableController` para operar via `SyncService`, garantindo arquitetura consistente e testabilidade.**

> **Criado em**: 2025-12-28 | **Assigned**: AI-NARUTO
>
> ![Status](https://img.shields.io/badge/Status-In%20Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> **Relacionados**: [docs/80--analyses-wip/AI-NARUTO--PLAN-20251229-backlog-sweep.md](../../80--analyses-wip/AI-NARUTO--PLAN-20251229-backlog-sweep.md)

## **Descrição Detalhada**

O trait `SyncableController` estava consultando modelos diretamente (`Model::query()`), o que dificulta injeção de dependências e quebra a separação de responsabilidades. Precisamos introduzir um `SyncService` dedicado responsável por orquestrar o fluxo de sincronização (changed/deleted/serverTime) e permitir que controllers apenas deleguem chamando `performSync()`.

> [!TIP]
> **Contexto de Negócio**: A sincronização é usada por integrações multi-tenant; concentrar a lógica em um serviço evita duplicação, permite uso de repositories e reduz riscos de regressões.

## **Objetivos / Acceptance Criteria**

- [ ] Criar (ou validar) a existência de `App\Services\SyncService` com métodos `sync`, `buildChangedQuery`, `buildDeletedQuery`, `getChangedData` e `performSync`.
- [ ] `SyncService` deve usar `TenantContext` e tentar resolver repositories mapeados antes de cair no `Model::query()`.
- [ ] `SyncableController` deve receber `SyncService` por injeção de dependência e delegar chamadas ao serviço.
- [ ] Adicionar/validar testes unitários (`tests/Unit/Services/SyncServiceTest.php`) cobrindo filtros `forBusiness`, `changedSince`, `excludeIds` e remoções.
- [ ] Registrar validação manual/automática (phpunit) nesta task e no plano global.

## **Plano de Implementação**

1. **Arquiteto/Serviço**
   - [ ] Revisar implementação atual de `SyncService`.
   - [ ] Garantir que o map de repositories cubra os modelos usados pelos endpoints de sync.
2. **Controller Trait**
   - [ ] Confirmar que `SyncableController` injeta `SyncService` no construtor e expõe helper `performSync`.
3. **Testes**
   - [ ] Rodar `php artisan test tests/Unit/Services/SyncServiceTest.php`.
   - [ ] Atualizar testes caso falhem (fixtures/factories).
4. **Documentação & Task Flow**
   - [ ] Atualizar esta task com os resultados.
   - [ ] Registrar check-in no Break Room ao concluir.
   - [ ] Ao final, mover para `77--done` sem prefixo e referenciar plano.

## **Resultados & Encerramento**

_Em andamento._
