---
title: Task 20251228-08 - Corrigir UsersListTest
subtitle: Falha na limpeza do schema SQLite durante testes
description: Corrigir o erro provocado por tentativa de alterar sqlite_master durante o UsersListTest
author: AI-TRON
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-08

# ✅ Task: 20251228-08 - Corrigir UsersListTest

**Impedir que o `UsersListTest` tente remover objetos do schema SQLite, garantindo que o teste rode sem exceptions.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-TRON
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Ao executar `php artisan test`, o teste `Tests\\Feature\\UsersListTest` falha com:
```
SQLSTATE[HY000]: General error: 1 table sqlite_master may not be modified
(Connection: sqlite, SQL: delete from "main".sqlite_master where type in
('table', 'index', 'trigger'))
```

Isso indica que algum trecho de código (provavelmente reset manual de tabelas) está rodando contra o SQLite in-memory usado pelo PHPUnit, o que não é permitido. Precisamos ajustar o teste (ou o helper usado por ele) para utilizar as ferramentas padrão do Laravel (`RefreshDatabase`, `migrate:fresh`, etc.) em vez de manipular diretamente `sqlite_master`.

> [!TIP]
> **Contexto**: O teste garante que usuários comuns não enxerguem o usuário admin SaaS na listagem. Sem rodar, perde-se regressão importante de RBAC.

## 🎯 Objetivos / Acceptance Criteria

- [ ] `UsersListTest` executa sem lançar `QueryException` em SQLite.
- [ ] Nenhuma manipulação direta de `sqlite_master` permanece no teste/helper.
- [ ] Cenários de visibilidade de usuários continuam protegidos por assertions.
- [ ] Teste pode ser executado isoladamente (`php artisan test --filter=UsersListTest`).

## 🛠 Plano de Implementação

### 1. Diagnóstico
- [ ] Revisar o teste e os traits/helpers compartilhados para localizar a chamada que tenta remover tabelas manualmente.
- [ ] Confirmar se há `Schema::dropAllTables()` ou comandos semelhantes rodando fora do driver correto.

### 2. Correção
- [ ] Substituir a limpeza manual por traits oficiais do Laravel ou condicionais que ignorem SQLite.
- [ ] Caso seja preciso truncar tabelas específicas, utilizar `DB::statement('DELETE FROM ...')` em vez de mexer no schema.

### 3. Validação
- [ ] Rodar o teste individualmente e garantir sucesso.
- [ ] Executar `php artisan test --filter=Users` para verificar que demais testes não foram impactados.

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Se a limpeza manual for realmente necessária para drivers como Postgres, precisamos manter comportamento equivalente sem quebrar SQLite.

* **Q**: O problema ocorre em banco Postgres?
  * **A**: Não. O erro só aparece em SQLite usado nos testes, mas devemos manter compatibilidade com ambos drivers.

## 🔗 Referências

* [Documentação RefreshDatabase](https://laravel.com/docs/testing#resetting-the-database-after-each-test)
* [QueryException stack trace do artisan test]

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Tests Patterns](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**
