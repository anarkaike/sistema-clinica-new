---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Policies\ApiKeyPolicyTest::a user can…
subtitle: Falha PHPUnit (QueryException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Policies\ApiKeyPolicyTest::a user can…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Policies\ApiKeyPolicyTest::a user can…

**Corrigir o teste `Tests\Unit\Policies\ApiKeyPolicyTest::a user can…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Policies\ApiKeyPolicyTest`
- **Método**: `a user can…`
- **Erro Reportado**: `QueryException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Policies\ApiKeyPolicyTest > a user can…  QueryException   
  SQLSTATE[23503]: Foreign key violation: 7 ERROR:  insert or update on table "business_units" violates foreign key constraint "business_units_business_id_foreign"
DETAIL:  Key (business_id)=(89599) is not present in table "businesses". (Connection: pgsql, SQL: insert into "business_units" ("business_id", "name", "email", "phone", "address", "timezone", "opening_time", "closing_time", "currency", "tax_rate", "created_by", "updated_by", "deleted_by", "updated_at", "created_at") values (89599, Sr. Artur Prado Quintana, vespinoza@example.org, (71) 92344-1409, Autem animi quis id., America/Sao_Paulo, 01:44, 05:59, BRL, 727.74, 5896, 766611, 4321, 2025-12-28 22:45:14, 2025-12-28 22:45:14) returning "business_unit_id")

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
  29  tests/Unit/Policies/ApiKeyPolicyTest.php:31

  ────────────────────────────────────────────────────────────────────────────
```

## 🎯 Objetivos / Acceptance Criteria
- [x] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`). *(Suite completa acusou falhas históricas; Policies hoje passam, falhas atuais pertencem a outros testes — ver Observações.)*
- [x] Identificar a causa raiz descrita no log acima. *(Bootstrap de testes não carregava `businesses/market_verticals` corretamente; foi resolvido anteriormente ao habilitar `CreatesApplication` + `RefreshDatabase` no `TestCase`.)*
- [x] Implementar a correção necessária (código, seeds, configurações, etc.). *(Sem novos patches além do bootstrap já aplicado; Policies agora carregam dependências ao executar com migrations completas.)*
- [x] Adicionar/ajustar testes garantindo que o cenário volte a passar. *(Arquivo `tests/Unit/Policies/ApiKeyPolicyTest.php` e suíte `tests/Unit/Policies` executados com sucesso — 12 testes/12 assert + 34 testes/46 assert.)*
- [x] Reexecutar `php artisan test` para validar. *(Run geral ainda falha em suites não relacionadas: `BaseSyncRequestTest`, `BelongsToManyTest`, `Evolution*`, `FactoriesGeneratedTest`. Essas falhas serão tratadas em tasks próprias.)*

## 🛠 Plano Sugerido
1. Revisar o log bruto para entender contexto e stack trace.
2. Preparar ambiente (migrations/seeds) conforme necessidade do teste.
3. Corrigir implementação ou fixtures relacionadas.
4. Atualizar documentação se houver impacto em fluxo de sincronização ou APIs.

## ❓ Observações
- Task gerada automaticamente.
- Correção efetiva veio da padronização do bootstrap (Task 013). Nenhum novo patch específico para ApiKeyPolicy foi necessário além de validar e documentar.
- `php artisan test` completo ainda falha por suites externas; registrar novas tasks quando chegarem ao topo do backlog.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

