---
type: task-feature
title: Task 20251228-11 - Corrigir UsersSyncTest
subtitle: Sync geral deve funcionar em ambiente PostgreSQL único
description: Ajustar UsersSyncTest para rodar conforme o novo padrão (somente Postgres) garantindo validação de registros alterados/deletados
author: AI-SASUKE
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-11

# ✅ Task: 20251228-11 - Corrigir UsersSyncTest

**Permitir que o `UsersSyncTest` execute sem exceptions, validando retorno de alterados/deletados na sincronização de usuários no ambiente PostgreSQL.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-SASUKE (assumido em 2025-12-28)
>
> ![Status](https://img.shields.io/badge/Status-Concluído-brightgreen?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Mapeamento Testes PHPUnit](../33--in-dev/AI-JIRAYA--TASK-20251228-mapeamento-testes-phpunit.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Falha observada anteriormente ao forçar SQLite:
```
SQLSTATE[HY000]: General error: 1 table sqlite_master may not be modified
(Connection: sqlite, SQL: delete from "main".sqlite_master where type in
('table', 'index', 'trigger'))
```

O teste `Tests\\Feature\\UsersSyncTest` força `config()->set('database.default', 'sqlite')` e roda migrations manuais, o que não faz mais sentido agora que todos os ambientes (dev/test/prod) utilizam apenas PostgreSQL. Precisamos remover essas condições antigas, mantendo o cenário de sync funcional e aproveitando `RefreshDatabase`.

> [!TIP]
> **Contexto**: Este teste valida o comportamento principal da API de sincronização (retornar registros alterados e deletados). É parte crítica da estratégia offline-first.

## 🎯 Objetivos / Acceptance Criteria

- [x] Teste executa com sucesso em PostgreSQL (banco padrão de testes).
- [x] Continua garantindo que registros alterados e deletados são retornados corretamente.
- [x] Setup/teardown usa traits suportados (`RefreshDatabase`, `DatabaseTransactions`, etc.).
- [x] Execução isolada `php artisan test --filter=UsersSyncTest` passa.

## 🛠 Plano de Implementação

### 1. Diagnóstico
- [x] Identificar pontos no teste/setup que alternam driver para SQLite.
- [x] Confirmar dependências (seeders, factories, traits) necessárias para Postgres.

### 2. Correção
- [x] Remover configuração dinâmica de driver e migrações manuais.
- [x] Garantir dados de cenário usando factories consistentes com Postgres.

### 3. Validação
- [x] Rodar `php artisan test --filter=UsersSyncTest`.
- [x] Rodar `php artisan test --filter=UsersSyncEdgeTest`.

## 📋 Plano Consolidado (anteriormente em `docs/80--analyses-wip/AI-SASUKE--PLAN-UsersSyncTest.md`)

### 🎯 Objetivo
Restaurar `UsersSyncTest` garantindo que o cenário de sincronização rode integralmente usando PostgreSQL (único driver em todos os ambientes) e mantenha a verificação de registros alterados/deletados.

### ✅ Checklist
- [x] Reproduzir falhas atuais (`php artisan test --filter=UsersSyncTest`)
- [x] Revisar helpers/traits utilizados para limpar dados à procura de referências ao SQLite
- [x] Ajustar teste/setup para operar apenas em Postgres, removendo `config()->set('database.default', 'sqlite')` e migrações manuais
- [x] Validar `UsersSyncTest`
- [x] Validar `UsersSyncEdgeTest` (garantir que ambos coexistem)
- [x] Atualizar task com conclusões e próximos passos

### 🧠 Notas Rápidas
- O trecho antigo forçava `config()->set('database.default', 'sqlite')`; removido para alinhar ao padrão Postgres-only.
- Não restaram referências a `sqlite_master`; o `RefreshDatabase` cuida do reset de tabelas.
- Cenário utiliza apenas factories (`MarketVertical`, `Plan`, `Business`, `Membership`, `Role`, `User`) compatíveis com Postgres.

### ✅ Resultado
- `php artisan test --filter=UsersSyncTest` ✅ (1 teste, 9 asserções).
- `php artisan test --filter=UsersSyncEdgeTest` ✅ (1 teste, 3 asserções).

## ❓ Dúvidas & Riscos

> [!WARNING]
> * Alterar o helper global pode exigir retestar toda a suíte de sync.

* **Q**: Podemos simplesmente usar `RefreshDatabase`?
  * **A**: Sim, desde que o tempo de execução continue aceitável.

## 🔗 Referências

* Logs do artisan test
* [Sync Endpoints Pattern](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Padrões de Testes](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**
