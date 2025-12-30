---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessRelationsTest::busines…
subtitle: Falha PHPUnit (QueryException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessRelationsTest::busines…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Models\BusinessRelationsTest::busines…

**Corrigir o teste `Tests\Unit\Models\BusinessRelationsTest::busines…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Models\BusinessRelationsTest`
- **Método**: `busines…`
- **Erro Reportado**: `QueryException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Models\BusinessRelationsTest > busines…  QueryException   
  SQLSTATE[23503]: Foreign key violation: 7 ERROR:  insert or update on table "business_units" violates foreign key constraint "business_units_business_id_foreign"
DETAIL:  Key (business_id)=(739957465) is not present in table "businesses". (Connection: pgsql, SQL: insert into "business_units" ("business_id", "name", "email", "phone", "address", "timezone", "opening_time", "closing_time", "currency", "tax_rate", "created_by", "updated_by", "deleted_by", "updated_at", "created_at") values (739957465, Srta. Mariana Paulina Amaral, correia.igor@example.net, (71) 91946-0086, Omnis inventore voluptatem iste., America/Sao_Paulo, 19:58, 23:04, BRL, 700.89, 3017571, 2589, 7365854, 2025-12-28 22:44:11, 2025-12-28 22:44:11) returning "business_unit_id")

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

      [2m+28 vendor frames [22m
  29  tests/Unit/Models/BusinessRelationsTest.php:99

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

## ✅ Resultados
- Ajustamos `BusinessUnitFactory` para usar `Business::factory()` em `business_id`, garantindo que cada unidade possua um business persistido. @database/factories/BusinessUnitFactory.php#1-26
- `php artisan test --filter=BusinessRelationsTest` agora passa com 15/15 cenários (50 assertions) em Postgres.

## 🧾 Evidências
```bash
php artisan test --filter=BusinessRelationsTest
# Tests: 15 passed (50 assertions) | Duration: 4.78s
```


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

