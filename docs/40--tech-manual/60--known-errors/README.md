---
title: Erros Conhecidos
subtitle: Base de Conhecimento de Erros
description: Base de conhecimento para erros diagnosticados e limitações conhecidas.
last_updated: 2025-12-27
author: Sistema Clínica Team
---

> 🏠 [Docs](../../README.md) > [Tech Manual](../README.md) > Known Errors

# 🐛 Erros Conhecidos (Known Errors)

## 📑 Índice

| Erro | Sintoma | Solução |
| :--- | :--- | :--- |
| [ERR-001] Timeout na Sincronização | App trava ao sincronizar muitos dados | Paginação em lote |
| [ERR-002] Business ID nulo em Jobs | Jobs falham ao acessar models tenant | Passar business_id manualmente |

## 📂 Visão Geral
Base de conhecimento para erros que já foram diagnosticados e resolvidos, ou limitações conhecidas do sistema.

## 🐛 Como reportar
Use o template `TPL--TASK--bug-fix.md` em `.ai-doc/ai-modules/___templates/assets/` e registre a task diretamente em `.ai-doc/data/tasks/`. Quando resolvidos e documentados, mova para cá se for um conhecimento útil de longo prazo.

## 📚 Catálogo de Erros

### [ERR-001] Timeout na Sincronização
*   **Sintoma**: App trava ao tentar sincronizar muitos dados pela primeira vez.
*   **Causa**: Volume excessivo de dados sem paginação no endpoint de sync.
*   **Solução**: Implementada paginação em lote no `SyncableController` (Veja **[Sync Endpoints](../20--project-architecture-patterns/backend-patterns/sync-endpoints.md)**).

### [ERR-002] Business ID nulo em Jobs
*   **Sintoma**: Jobs de fila falham ao acessar models tenant-owned.
*   **Causa**: Contexto do tenant não é preservado automaticamente na fila.
*   **Solução**: Passar `business_id` no construtor do Job e carregar manualmente (Veja **[Multi-Tenancy](../20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**).

## 🔗 Links Relacionados
*   [Template de Bug Report](../../.ai-doc/ai-modules/___templates/assets/TPL--TASK--bug-fix.md)

