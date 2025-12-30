---
type: task-feature
title: Task 00043 - Cobertura de testes Lookup
subtitle: Expandir testes backend e frontend do sistema de lookups
description: Resolver lacunas de testes listadas na análise de cobertura para garantir robustez nos hooks, API layer e camada de backend.
author: AI-HOKAGE
status: in_progress
---

> 🍞 **Caminho**: [Home](../README.md) > [Tasks](../README.md) > Task 00043

# ✅ Task: 00043 - Cobertura de testes Lookup

**Aumentar a cobertura de testes do sistema de lookup, atacando as lacunas críticas identificadas em backend (validações, filtros, repository) e frontend (API layer, queries, mappers, filter provider).**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-In%20Progress-yellow?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-High-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise de Cobertura de Testes Lookup](../../80--analyses-wip/analise-cobertura-testes-lookup.md) • [Lookups Documentation](../../40--tech-manual/40--entities/lookups.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Completar os testes descritos na análise: backend precisa cobrir validações, filtros/buscas e repository (incluindo edge cases e multi-tenancy), enquanto o frontend precisa fechar gaps no API layer, hooks TanStack Query, mappers, filter provider e integrações com componentes que consomem lookups.

## 🎯 Objetivos / Acceptance Criteria

- [ ] Validar que **LookupRequest** está completamente coberto quanto a obrigatoriedade, limites de tamanho, tipos corretos e unicidade `(type,value)` em create e update.
- [ ] Cobrir filtros, paginação, ordenação e busca em `LookupController` e garantir que casos de erro são testados.
- [ ] Criar testes de unitários para `LookupRepository` e garantir edge cases (metadata, color_hex, campanhas multi-tenant).
- [ ] Validar políticas (`LookupPolicy`) e observer (`LookupObserver`) com cenários de permissão e invalidade de cache.
- [ ] Complementar testes de API layer, queries, mappers e filter provider com cache, erros HTTP e diferentes `idMode`.
- [ ] Garantir que componentes Vue que dependem de lookups tenham ao menos um teste de renderização/validação ou um teste E2E que abrange selects baseados em lookup.
- [ ] Documentação de resultados atualizada em `docs/40--tech-manual/40--entities/lookups.md` e links mencionados na análise.

## 🛠 Plano de Implementação

### 1. Backend (Laravel)
- [ ] Expandir `tests/Feature/Api/LookupRequestValidationTest.php` para cobrir todos os campos e regras de unicidade/documentação.
- [ ] Atualizar `tests/Feature/Api/LookupControllerTest.php` com filtros, paginação, ordenação, busca por texto e respostas de erro (401/404).
- [ ] Criar `tests/Unit/Repositories/LookupRepositoryTest.php` se ainda não existir, cobrindo CRUD, edge cases e multi-tenant.
- [ ] Adicionar `tests/Unit/Policies/LookupPolicyTest.php` e `tests/Unit/Observers/LookupObserverTest.php` para os cenários críticos apontados.

### 2. Frontend (Vue.js + TanStack Query)
- [ ] Completar testes de `resources/js/modules/lookups/data/__tests__/api.spec.ts` para `listLookups`, `listLookupsNoCache` e `getLookupsByType` com todos os parâmetros e erros HTTP simulados.
- [ ] Atualizar `__tests__/queries.complete.spec.ts` para cobrir cache, `idMode`, sorting e estados de loading/erro.
- [ ] Reforçar `mappers.spec.ts` e `LookupFilterProvider.spec.ts` com os casos de fallback de label, color_hex e duplicatas.
- [ ] Criar ou atualizar testes de componentes que consomem lookups (por exemplo, selects em filtros ou forms) para garantir renderização correta e uso de hooks.
- [ ] Adicionar teste E2E/Playwright específico para flow que depende de lookups (validando selects e submissão).

### 3. Validação Final
- [ ] Revisão de código (peer review) e execução local de testes (PHPUnit + Vitest + Playwright quando aplicável).
- [ ] Atualizar `docs/40--tech-manual/40--entities/lookups.md` com resumos dos novos testes e links para arquivos relevantes.
- [ ] Preencher checklist de cobertura e registrar métricas reais (antes/depois).

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Risco:** Dependências do Orion podem estar instáveis, afetando testes de ordenação/paginação (mockar com dados controlados).  
> **Q:** Como garantir que testes de observer não dependam de jobs externos?  
> **A:** Mockar invalidade de cache manualmente com observers de teste e não despachar jobs reais.

## 🔗 Referências

* [docs/40--tech-manual/40--entities/lookups.md](../../40--tech-manual/40--entities/lookups.md)
* [docs/padroes-testes/](../../padroes-testes/)
* [docs/80--analyses-wip/analise-cobertura-testes-lookup.md](../../80--analyses-wip/analise-cobertura-testes-lookup.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

