---
title: Testes e Qualidade
subtitle: 40--tech-manual/50--testing
description: Diretrizes, otimizações e links para estratégias de testes (PHPUnit, Vitest, Playwright, pipelines).
author: Quality Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Manual Técnico](../README.md) > Testing

# 🧪 Manual Técnico · Testing

**Centraliza padrões, ferramentas e automações relacionados aos testes do projeto (backend, frontend e E2E).**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: Quality Chapter

---

## 🎯 Visão Geral

Esta pasta agrega guias complementares às seções de `20--project-architecture-patterns/tests-patterns`. Aqui ficam otimizações específicas, estudos de performance e qualquer documentação de suporte necessária para manter a suíte saudável.

> [!TIP]
> Para instruções oficiais por camada, continue consultando `docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/`.

## 📑 Conteúdo

- **[`30--test-optimizations.md`](./30--test-optimizations.md)**: Táticas para acelerar suites e reduzir flakes.
- _(adicione novos arquivos seguindo o template `tmp--global--doc-tech-pattern.md` quando necessário)._

## 🤝 Convenções Locais

1. **Metadados obrigatórios** nos arquivos (frontmatter com status e owner).
2. **Referencie scripts** sempre que descrever uma otimização (ex.: `npm run test:fast`).
3. **Links cruzados** para os testes reais (pasta `tests/`, `resources/js/__tests__`, `tests/playwright`).

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Padrões de Teste](../20--project-architecture-patterns/tests-patterns/README.md)**: SSoT das camadas de teste.
> *   **[Tech Stack · Vitest](../../55--tech-stack/vitest.md)** e **[Tech Stack · Playwright](../../55--tech-stack/playwright.md)**: configurações detalhadas.
> *   **[Workflow `/ai-tpl-bugfix`](../../.windsurf/workflows/ai-tpl-bugfix.md)**: passo a passo para correções guiadas por testes.
