---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessUnitRelationsTest::bus…
subtitle: Falha PHPUnit (QueryException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-OrionZen
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessUnitRelationsTest::bus…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessUnitRelationsTest::bus…

**Corrigir o teste `Tests\Unit\Models\BusinessUnitRelationsTest::bus…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Models\BusinessUnitRelationsTest`
- **Método**: `bus…`
- **Erro Reportado**: `QueryException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Models\BusinessUnitRelationsTest > bus…  QueryException   
  SQLSTATE[42P01]: Undefined table: 7 ERROR:  relation "market_vertical_translations" does not exist
LINE 1: select * from "market_vertical_translations" where "locale" ...
                      ^ (Connection: pgsql, SQL: select * from "market_vertical_translations" where "locale" in (pt_BR, en) and "market_vertical_translations"."item_id" in (0))

  at vendor/laravel/framework/src/Illuminate/Database/Connection.php:826
    822▕                     $this->getName(), $query, $this->prepareBindings($bindings), $e
    823▕                 );
    824▕             }
    825▕ 
  ➜ 826▕             throw new QueryException(
    827▕                 $this->getName(), $query, $this->prepareBindings($bindings), $e
    828▕             );
    829▕         }
    830▕     }

      [2m+29 vendor frames [22m
  30  tests/Unit/Models/BusinessUnitRelationsTest.php:223

  ────────────────────────────────────────────────────────────────────────────
```

## 🎯 Objetivos / Acceptance Criteria
- [ ] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`).
- [ ] Identificar a causa raiz descrita no log acima.
- [ ] Implementar a correção necessária (código, seeds, configurações, etc.).
- [ ] Adicionar/ajustar testes garantindo que o cenário volte a passar.
- [ ] Reexecutar `php artisan test` para validar.

## 🛠 Plano Sugerido
1. Revisar o log bruto para entender contexto e stack trace.
2. Preparar ambiente (migrations/seeds) conforme necessidade do teste.
3. Corrigir implementação ou fixtures relacionadas.
4. Atualizar documentação se houver impacto em fluxo de sincronização ou APIs.

## ❓ Observações
- Task gerada automaticamente.
- Manter anotação de troubleshooting e solução ao mover para `33--in-dev`.

## 🚧 Progresso
- [x] Movida para `33--in-dev` e atribuída ao AI-OrionZen (2025-12-29 01:30).
- [x] Diagnóstico confirmado: tabela existe, mas a factory não criava traduções → ajuste em `MarketVerticalFactory`.
- [x] Correção aplicada (afterCreating + truncate do campo `key`); `php artisan test --filter=BusinessUnitRelationsTest` passou (14 cenários / 55 asserts).
- [x] Documentação/Break Room atualizados com o fechamento do lote.
- [x] Registrado no checklist global; aguardando apenas outras suites não relacionadas para o run completo.

## ✅ Resultados
- `MarketVerticalFactory` agora cria traduções consistentes (`pt_BR`/`en`) e limpa o campo `key`, evitando colisões.
- `php artisan test --filter=BusinessUnitRelationsTest` → ✅ 14 passed / 55 assertions (2025-12-29 05:10 BRT).
- Run completo do `php artisan test` ainda falha em módulos externos (Anamnesis Question Scope, Schedule Override, Aggregations, Lookup Concurrency), já registrados em tasks próprias.

## 📎 Evidências
- `php artisan test --filter=BusinessUnitRelationsTest`
- Logs anexados no plano `AI-OrionZen--PLAN-20251229-business-unit-scopes.md` (agora marcado como concluído).

## 🗂️ Plano Incorporado
> **Fonte original**: `docs/80--analyses-wip/AI-OrionZen--PLAN-20251229-business-unit-scopes.md`  
> (copiado integralmente para manter rastreabilidade antes de remover o plano separado)

---

### 🎯 Objetivo
Garantir que `BusinessUnitRelationsTest` (linhas 238/254) e `BusinessUnitScopesTest` passem em Postgres, resolvendo dependências de `market_vertical_translations` e preparando seeds/factories consistentes.

### 📚 Contexto
- Erros apontam ausência da tabela `market_vertical_translations` quando `BusinessUnit` tenta carregar `marketVertical.translation`.
- Lote anterior (001–003) já ajustou `BusinessUnitFactory` → `Business::factory()`; precisamos confirmar se ainda falta seed/relacionamento em `MarketVertical` para esses cenários.
- Tasks ativas: IDs 007, 008 (BusinessUnitRelations) e 009 (BusinessUnitScopes).

### ✅ Checklist de Ações
- [x] Reproduzir falhas: `php artisan test --filter=BusinessUnitRelationsTest` (linhas 238/254) e `--filter=BusinessUnitScopesTest`.
- [x] Auditar migrations/factories de `market_verticals` e `market_vertical_translations` (incluir seed mínimo via factory ou seeder dedicado).
- [x] Ajustar factories (`BusinessFactory`, `MarketVerticalFactory`, etc.) para criar traduções associadas sempre que necessário.
- [x] Revalidar `BusinessUnitRelationsTest` completo.
- [x] Revalidar `BusinessUnitScopesTest` completo.
- [x] Documentar evidências nas três tasks + identidade + Break Room.

### 🔭 Métricas de Sucesso
- Testes citados passam isoladamente e na suíte completa.
- Factories garantem dados multilíngues consistentes para `market_verticals`.
- Tasks 007–009 movidas para `77--done` com resultados rastreáveis.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

