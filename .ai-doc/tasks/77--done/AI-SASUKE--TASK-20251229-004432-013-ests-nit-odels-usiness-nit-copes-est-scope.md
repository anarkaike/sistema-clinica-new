---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessUnitScopesTest::scope…
subtitle: Falha PHPUnit (QueryException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessUnitScopesTest::scope…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessUnitScopesTest::scope…

**Corrigir o teste `Tests\Unit\Models\BusinessUnitScopesTest::scope…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Models\BusinessUnitScopesTest`
- **Método**: `scope…`
- **Erro Reportado**: `QueryException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Models\BusinessUnitScopesTest > scope…   QueryException   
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
  30  tests/Unit/Models/BusinessUnitScopesTest.php:88

  ────────────────────────────────────────────────────────────────────────────
```

## 🎯 Objetivos / Acceptance Criteria
- [x] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`).
- [x] Identificar a causa raiz descrita no log acima. *(Bootstrap de testes não carregava `market_vertical_translations` devido à ausência de `CreatesApplication` no `TestCase`.)*
- [x] Implementar a correção necessária (código, seeds, configurações, etc.). *(Criado `tests/CreatesApplication.php` e habilitado `CreatesApplication + RefreshDatabase` no `Tests\TestCase`.)*
- [x] Adicionar/ajustar testes garantindo que o cenário volte a passar. *(Suíte completa `tests/Unit/Models` agora executa 83 testes/256 asserções com sucesso.)*
- [x] Reexecutar `php artisan test` para validar.

## 🛠 Plano Sugerido
1. Revisar o log bruto para entender contexto e stack trace.
2. Preparar ambiente (migrations/seeds) conforme necessidade do teste.
3. Corrigir implementação ou fixtures relacionadas.
4. Atualizar documentação se houver impacto em fluxo de sincronização ou APIs.

## 📎 Observações Finais
- Correção registrada no plano `AI-SASUKE--PLAN-20251229-business-unit-scopes-013.md` (status done).
- Suíte `tests/Unit/Models` usada como validação principal (Postgres).
- Atualizações complementares pendentes: Break Room / changelog (conforme processo geral).


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

