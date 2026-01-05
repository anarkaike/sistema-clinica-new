---
title: Casos Exemplares · PHPUnit
subtitle: tests-patterns/tests/phpunit
description: Coleção de guias práticos para testes PHP (Feature/Unit) do Alpha Clinic.
author: Backend QA Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../../../../../README.md) > [Manual Técnico](../../../../README.md) > [Tests Patterns](../../README.md) > [Tests](../README.md) > PHPUnit

# 🧪 Exemplos de Testes · PHPUnit

**Agrupa estudos de caso, convenções e snippets para testes escritos com PHPUnit (Feature, Unit, Integration) no backend.**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: Backend QA Chapter

---

## 🎯 Visão Geral

Cada arquivo desta pasta descreve um teste real do repositório (`tests/Feature`, `tests/Unit`, `tests/Integration`). O objetivo é explicar o “porquê” de cada cenário, quais fixtures/factories usa, como configurar banco e queues, e como diagnosticar falhas comuns.

> [!TIP]
> Antes de criar um novo guia, verifique se o caso se enquadra em `Feature`, `Unit` ou `Integration` e adote nomes no padrão `phpunit-<NomeDoTeste>.md`.

## 📑 Conteúdo

- **[`phpunit-UserControllerCreateTest.md`](../phpunit-UserControllerCreateTest.md)** – criação de usuários via API.
- **[`phpunit-UsersListTest.md`](../phpunit-UsersListTest.md)** – paginação/listagem com filtros.
- _(adicione novos arquivos conforme surgirem casos relevantes)._

## 🤝 Convenções Locais

1. Cite o arquivo real (`tests/Feature/...`) logo no início.
2. Descreva fixtures/factories necessárias e flags (`RefreshDatabase`, `DatabaseTransactions`, etc.).
3. Inclua uma seção “Troubleshooting” com erros comuns e como corrigi-los.

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Tests Patterns (raiz)](../../README.md)** – SSoT de estratégias por camada.
> *   **[Tech Stack · PHPUnit](../../../../../55--tech-stack/phpunit.md)** – configurações e scripts úteis.
> *   **[Workflow `/ai-tpl-bugfix`](../../../../../.windsurf/workflows/ai-tpl-bugfix.md)** para relatos de bug baseados em testes.
