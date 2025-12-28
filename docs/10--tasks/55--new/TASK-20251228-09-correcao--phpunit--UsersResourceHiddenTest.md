---
title: Task 20251228-09 - Corrigir UsersResourceHiddenTest
subtitle: Erro ao limpar schema SQLite durante o teste de resource
description: Ajustar o UsersResourceHiddenTest para não tentar modificar sqlite_master
author: AI-TRON
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-09

# ✅ Task: 20251228-09 - Corrigir UsersResourceHiddenTest

**Garantir que o teste `UsersResourceHiddenTest` rode sem exceções de schema, validando a ocultação de campos sensíveis.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-TRON
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Durante `php artisan test`, o teste `Tests\\Feature\\UsersResourceHiddenTest` falha com:
```
SQLSTATE[HY000]: General error: 1 table sqlite_master may not be modified
(Connection: sqlite, SQL: delete from "main".sqlite_master where type in
('table', 'index', 'trigger'))
```

Isso indica que o teste (ou algum trait/helper carregado nele) está tentando limpar todas as tabelas usando comandos incompatíveis com SQLite. Precisamos refatorar o setup/teardown para respeitar o driver de teste.

> [!TIP]
> **Contexto**: O teste garante que o resource de usuários não exponha campos como password, tokens etc. Não podemos deixar esse cenário sem cobertura.

## 🎯 Objetivos / Acceptance Criteria

- [ ] O teste roda sem lançar `QueryException` em SQLite.
- [ ] A limpeza de estado usa mecanismos suportados (RefreshDatabase, DatabaseTransactions, etc.).
- [ ] Continua validando que o campo `password` não aparece na response.
- [ ] Execução isolada `php artisan test --filter=UsersResourceHiddenTest` passa.

## 🛠 Plano de Implementação

### 1. Investigação
- [ ] Rastrear onde ocorre a chamada para deletar de `sqlite_master` (helpers, base test case ou trait).
- [ ] Confirmar se outros testes compartilham a mesma rotina e preparar correção reutilizável.

### 2. Correção
- [ ] Ajustar para que o reset utilize `RefreshDatabase` ou `DatabaseMigrations`.
- [ ] Caso haja necessidade específica de truncar tabelas, converter para `DB::table()->truncate()`.

### 3. Validação
- [ ] Executar o teste individualmente.
- [ ] Rodar suíte de Users Feature Tests para garantir estabilidade.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Alterar o trait comum pode impactar outros testes; aplicar condicionais por driver se necessário.

* **Q**: É preciso manter a limpeza manual para Postgres?
  * **A**: Sim, mas deve haver fallback seguro para SQLite.

## 🔗 Referências

* [RefreshDatabase - Docs Laravel](https://laravel.com/docs/testing#resetting-the-database-after-each-test)
* Log da falha do UsersResourceHiddenTest

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Padrões de Testes](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**
