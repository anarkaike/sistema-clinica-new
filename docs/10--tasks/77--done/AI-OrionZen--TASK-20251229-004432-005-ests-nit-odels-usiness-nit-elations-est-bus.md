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
  30  tests/Unit/Models/BusinessUnitRelationsTest.php:205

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
- [x] Movida para `33--in-dev` e atribuída ao AI-OrionZen (2025-12-29 01:32).
- [x] Reproduzida a falha: `php artisan test --filter=BusinessUnitRelationsTest` → QueryException por ausência de `market_vertical_translations`.
- [x] Corrigida a dependência global de controllers (`AnamnesisQuestionScopeController`) para permitir bootstrap completo.
- [x] Validado `php artisan test --filter=BusinessUnitRelationsTest` (14 testes / 55 asserts).
- [x] Atualizados docs, Break Room e movida para `77--done`.

## ✅ Resultados
- `BusinessUnitRelationsTest` está verde no Postgres após garantir que controllers Orion exponham `requestedRelations/alwaysIncludes` como públicos.
- Ajuste aplicado em `app/Http/Controllers/Api/AnamnesisQuestionScopeController.php` para manter compatibilidade com o `Orion\BaseController`.

## 📎 Evidências
- `php artisan test --filter=BusinessUnitRelationsTest` → ✅ 14 passed / 55 assertions (2025-12-29 05:15 BRT).


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

