---
title: Backlog Técnico
subtitle: Débitos, Refatorações e Melhorias
description: Lista consolidada de débitos técnicos com Definição de Pronto (DoD), estratégia de execução e roadmap.
last_updated: 2026-06-17
author: Sistema Clínica Team
---

> 🏠 [Docs](../../README.md) > [Tech Manual](../README.md) > Backlog

# 📋 Backlog Técnico

> ⭐ **[Executive Summary & Roadmap](00--executive-summary.md)** ← Comece aqui para visão consolidada

## 📑 Índice

| Seção | Descrição |
| :--- | :--- |
| [Executive Summary](00--executive-summary.md) | Visão consolidada, priorização, roadmap de execução |
| [Débitos Identificados](#-débitos-identificados) | Lista completa com severidade e esforço |
| [Por Fase de Execução](#-fases-de-execução) | Roadmap recomendado |
| [Antigos (Legacy)](#-itens-legados) | Débitos antigos não resolvidos |

## 📂 Visão Geral

**Análise Completa** realizada em 2026-06-17 identificou **10 categorias de débito técnico** no frontend, backend, e arquitetura.

- **Total Identificado**: ~120-140 horas de trabalho (~3.5-4 semanas para 1 dev)
- **Severidade**: 4× HIGH, 4× MEDIUM, 2× LOW
- **Status**: Todos com Definição de Pronto (DoD) completa

---

## 🔴 Débitos Identificados

### 🔴 Severidade ALTA (Critical)

Impactam **estabilidade financeira**, **segurança de tipos**, ou **experiência do usuário**.

| Débito | Esforço | Impacto | DoD |
| :--- | :--- | :--- | :--- |
| **[01 - Type Safety Migration](01--type-safety-migration.md)** | 40h | 657× `any` → tipos específicos | [✅ Completa](01--type-safety-migration.md#-definição-de-pronto-dod) |
| **[02 - Pages Duplication](02--pages-duplication.md)** | 24h | 8 páginas duplicadas, ambiguidade de rotas | [✅ Completa](02--pages-duplication.md#-definição-de-pronto-dod) |
| **[05 - i18n Hardcoding](05--internationalization-hardcoding.md)** | 12h | 12+ strings hardcoded, sem suporte multi-locale | [✅ Completa](05--internationalization-hardcoding.md#-definição-de-pronto-dod) |
| **[FR - Finance Repository Duplication](finance-repository-duplication.md)** | 8h | ⚠️ **RISCO FINANCEIRO** — bindings divergentes | [✅ Completa](finance-repository-duplication.md) |

### 🟡 Severidade MÉDIA (Important)

Impactam **manutenibilidade**, **testabilidade**, ou **organização de código**.

| Débito | Esforço | Impacto | DoD |
| :--- | :--- | :--- | :--- |
| **[03 - Module Structure Completion](03--module-structure-completion.md)** | 16h | 11 módulos incompletos, imports inconsistentes | [✅ Completa](03--module-structure-completion.md#-definição-de-pronto-dod) |
| **[04 - Composables Refactor](04--composables-refactor.md)** | 20h | 8 composables com 5-8 responsabilidades cada | [✅ Completa](04--composables-refactor.md#-definição-de-pronto-dod) |
| **[06 - Zod Validation Consistency](06--zod-validation-consistency.md)** | 14h | Schemas incompletos, falta runtime validation | [✅ Completa](06--zod-validation-consistency.md#-definição-de-pronto-dod) |
| **[07 - Component Duplication](07--component-duplication.md)** | 8h | 3× Card component duplicadas | [✅ Completa](07--component-duplication.md#-definição-de-pronto-dod) |

### 🟢 Severidade BAIXA (Nice to Have)

Impactam **leitura de código** ou **confiança em testes**, baixa prioridade se adiados.

| Débito | Esforço | Impacto |
| :--- | :--- | :--- |
| Long Relative Imports | 6h | 50+ imports com `../../../` |
| Unequal Test Coverage | 10h | Alguns módulos < 30% coverage |

---

## 🚀 Fases de Execução

Recomendação: **5 sprints de 1 semana cada** (ou 2-3 sprints paralelos se equipe > 1 dev).

### Sprint 0: Finance Emergency (URGENTE ⚠️)
- **Duração**: 1-2 dias
- **Blocker**: YES para Finance team
- [Documentação](finance-repository-duplication.md)

```
Seg-Ter: Identificar implementação ativa + consolidar
```

### Sprint 1: Type Safety Foundation
- **Duração**: 1 semana (40h)
- **Outcome**: Todas as APIs têm schemas Zod definidos
- [Documentação](01--type-safety-migration.md)

```
Seg-Qua: API contracts (schemas)
Qui-Sex: Testes + validação
```

### Sprint 2: Type Safety Propagation
- **Duração**: 1 semana (40h)
- **Outcome**: Composables e Services tipados
- [Documentação](01--type-safety-migration.md#phase-2-composables--services)

```
Seg-Ter: Composables update
Qua-Sex: Testing + validation
```

### Sprint 3: Pages Consolidation (PARALELO com Sprint 2-4)
- **Duração**: 1 semana (24h)
- **Outcome**: Pages consolidadas, sem ambiguidade
- [Documentação](02--pages-duplication.md)

```
Seg-Ter: Decidir páginas canônicas
Qua-Sex: Consolidação + testes E2E
```

### Sprint 4: Module Organization
- **Duração**: 1 semana (16h)
- **Outcome**: Módulos com estrutura completa (ui/, catalog/, utils/)
- [Documentação](03--module-structure-completion.md)

### Sprint 5: Composables Refactor + Validation
- **Duração**: 2 semanas (34h)
- **Outcome**: Composables split by responsibility, Zod consistent
- [Documentação](04--composables-refactor.md) + [06--zod-validation-consistency.md](06--zod-validation-consistency.md)

### Sprint 6: i18n + Components
- **Duração**: 1 semana (20h)
- **Outcome**: UI traduzível, Cards consolidadas
- [Documentação](05--internationalization-hardcoding.md) + [07--component-duplication.md](07--component-duplication.md)

### Sprint 7: Polish (Low Priority)
- **Duração**: 1 semana (16h)
- **Outcome**: Imports limpos, test coverage up
- Long relative imports, test coverage

---

## 📋 Itens Legados

Débitos mais antigos que foram documentados antes desta análise:

*   [ ] Extrair lógica de `AppointmentController` para `AppointmentService`.
*   [ ] Padronizar respostas de erro da API (RFC-7807).
*   [ ] Implementar cache em `ServiceCategoryController::index`.
*   [ ] Otimizar query de `UserWorkSchedule`.
*   [ ] Aumentar cobertura de testes unitários para `AiService`.
*   [ ] Criar testes E2E para fluxo de agendamento completo.

---

## 🤝 Priorização & Sincronização

Items aqui devem ser sincronizados com:

1. **Product Roadmap**: Débitos não devem bloquear features críticas
2. **Sprint Planning**: Priorizar ALTA severidade primeiro
3. **Code Review**: DoD checklist deve ser validado em cada PR
4. **CI/CD**: Testes devem passar antes de merge

---

## ✅ Definition of Done (Master DoD)

Cada PR que resolve um débito deve ter:

- [ ] Branch nomeada: `debt/01--type-safety-migration` ou similar
- [ ] Commits descritivos referenciando débito: `refactor(type-safety): ...`
- [ ] Tests: unit + E2E cobrindo casos de regressão
- [ ] Type check: `vue-tsc --noEmit` sem erros (frontend)
- [ ] Linter: `vendor/bin/pint --dirty` (backend) + `npm run lint` (frontend)
- [ ] Documentação atualizada (migrations guides se aplicável)
- [ ] Checklist do débito específico validada (✅ todos itens da Phase)
- [ ] Code review aprovada

---

> 📅 **Última Atualização**: 2026-06-17
> 🎯 **Status**: Pronto para execução (Planning complete)
> 🔗 **Recursos**: [Padrões Arquiteturais](../20--project-architecture-patterns/README.md) • [Tests Patterns](../tests-patterns/README.md)
