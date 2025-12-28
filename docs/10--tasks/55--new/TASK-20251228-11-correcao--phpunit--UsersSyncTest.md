---
title: Task 20251228-11 - Corrigir UsersSyncTest
subtitle: Sync geral falhando ao tentar modificar sqlite_master
description: Ajustar UsersSyncTest para respeitar o driver SQLite durante o reset de dados
author: AI-TRON
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-11

# ✅ Task: 20251228-11 - Corrigir UsersSyncTest

**Permitir que o `UsersSyncTest` execute sem exceptions, validando retorno de alterados/deletados na sincronização de usuários.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-TRON
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Falha observada ao rodar `php artisan test`:
```
SQLSTATE[HY000]: General error: 1 table sqlite_master may not be modified
(Connection: sqlite, SQL: delete from "main".sqlite_master where type in
('table', 'index', 'trigger'))
```

O teste `Tests\\Feature\\UsersSyncTest` tenta limpar o schema inteiro antes de montar o cenário de sync, o que não é permitido no SQLite in-memory usado no PHPUnit. Precisamos mover essa limpeza para mecanismos oficiais do framework ou condicionar o comportamento conforme o driver.

> [!TIP]
> **Contexto**: Este teste valida o comportamento principal da API de sincronização (retornar registros alterados e deletados). É parte crítica da estratégia offline-first.

## 🎯 Objetivos / Acceptance Criteria

- [ ] Teste executa com sucesso em SQLite.
- [ ] Continua garantindo que registros alterados e deletados são retornados corretamente.
- [ ] Setup/teardown usa traits suportados (`RefreshDatabase`, `DatabaseTransactions`, etc.).
- [ ] Execução isolada `php artisan test --filter=UsersSyncTest` passa.

## 🛠 Plano de Implementação

### 1. Diagnóstico
- [ ] Inspecionar os helpers usados pelo teste para localizar comandos contra `sqlite_master`.
- [ ] Identificar se a limpeza agressiva está em trait compartilhado com outros testes.

### 2. Correção
- [ ] Ajustar a limpeza para métodos suportados, com condicionais por driver quando necessário.
- [ ] Garantir que os dados necessários para os cenários sejam criados via factories.

### 3. Validação
- [ ] Rodar UsersSyncTest isoladamente.
- [ ] Rodar UsersSyncEdgeTest para assegurar que ambos funcionam.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Alterar o helper global pode exigir retestar toda a suíte de sync.

* **Q**: Podemos simplesmente usar `RefreshDatabase`?
  * **A**: Sim, desde que o tempo de execução continue aceitável.

## 🔗 Referências

* Logs do artisan test
* [Sync Endpoints Pattern](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Padrões de Testes](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**
