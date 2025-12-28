---
title: Task 20251228 - Refactory Patterns
description: Transformar a análise de padrões em plano acionável de refatoração para manter consistência arquitetural.
author: AI-HINATA
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 - Refactory Patterns

# ✅ Task: Refactory Patterns

**Objetivo**: Executar o plano de refatoração baseado na análise “Análise e Refatoração para Manutenção de Padrões”, garantindo consistência de multi-tenancy, frontend modular e cobertura de testes.

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HINATA
> 
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Descrição Detalhada

Refatorar pontos identificados na análise:
- Multi-tenancy: aplicar `TenantOwned` apenas onde há `business_id` direto (User, UserChangelogView) e manter `SyncScopes` onde necessário.
- Frontend: padronizar módulos em inglês, remover pastas temporárias, garantir estrutura uniforme (Index/Create/Edit/Show) e corrigir imports.
- Testes: cobrir cenários de erro/relacionamentos para ServicePackageItem e validar que remoções no frontend não quebram rotas/integrações.

## 🎯 Objetivos / Acceptance Criteria

- [ ] Controllers continuam estendendo `ResourceController` (filtro tenant ativo) – verificação por grep.
- [ ] Models com `business_id` direto usam `TenantOwned` e `SyncScopes`; modelos sem coluna direta não recebem `TenantOwned`.
- [ ] Frontend somente com pastas padronizadas em inglês; pastas temporárias removidas; estrutura uniforme por módulo (Index/Create/Edit/Show quando aplicável).
- [ ] Testes ServicePackageItem cobrem validação, erros 404/422/403 e relacionamentos; suite passando.
- [ ] Documentação atualizada refletindo exceções (models sem TenantOwned) e checklist finalizado.

## 🛠 Plano de Implementação

### Backend
- [ ] Confirmar `TenantOwned` apenas em `User` e `UserChangelogView`; revisar se algum outro model ganhou `business_id` recentemente.
- [ ] Garantir `fillable` e scopes corretos para `business_id` em `User`.
- [ ] Rodar testes de autorização multi-tenant após ajustes.

### Frontend
- [ ] Padronizar nomes de pastas restantes (se houver) em `resources/js/Pages` para inglês.
- [ ] Replicar estrutura uniforme (Index/Create/Edit/Show) nos módulos que ainda têm apenas Index.
- [ ] Atualizar imports e rotas após remoções/renomeações; rodar build/lint.

### Testes
- [ ] Expandir `ServicePackageItemControllerErrorTest` para 403 (tenant incorreto) e payload inválido em massa (422).
- [ ] Confirmar `ServicePackageItemModelRelationsTest` cobre eager load básico; adicionar cenários com soft deletes se necessário.
- [ ] Validar RepositoryTest existente cobre filtros por tenant.
- [ ] Rodar suite completa (`phpunit` e se aplicável `npm test` após corrigir ambiente npm).

### Documentação
- [ ] Atualizar análise ou README de padrões com exceções (models sem TenantOwned) e status final.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Renomear pastas pode quebrar imports Inertia; revisar logs de build.
> * Traits aplicados a models errados podem filtrar dados indevidos.

## 🔗 Referências

- Análise: `docs/80--analyses-wip/22--analysis-and-refactoring-for-standards-maintenance.md`
- ResourceController base: `app/Http/Controllers/Api/ResourceController.php`
- TenantOwned trait: `app/Models/Traits/TenantOwned.php`
- Testes ServicePackageItem: `tests/Feature/ServicePackageItem*`, `tests/Unit/Models/ServicePackageItemModelRelationsTest.php`
