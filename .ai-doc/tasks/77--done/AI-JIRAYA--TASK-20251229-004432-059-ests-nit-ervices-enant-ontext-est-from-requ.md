---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Services\TenantContextTest::from requ…
subtitle: Falha PHPUnit (QueryException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Services\TenantContextTest::from requ…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Services\TenantContextTest::from requ…

**Corrigir o teste `Tests\Unit\Services\TenantContextTest::from requ…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Services\TenantContextTest`
- **Método**: `from requ…`
- **Erro Reportado**: `QueryException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Services\TenantContextTest > from requ…  QueryException   
  SQLSTATE[23503]: Foreign key violation: 7 ERROR:  insert or update on table "business_units" violates foreign key constraint "business_units_business_id_foreign"
DETAIL:  Key (business_id)=(5955228) is not present in table "businesses". (Connection: pgsql, SQL: insert into "business_units" ("business_id", "name", "email", "phone", "address", "timezone", "opening_time", "closing_time", "currency", "tax_rate", "created_by", "updated_by", "deleted_by", "updated_at", "created_at") values (5955228, Mary Burgos, isaac67@example.org, (94) 93212-4133, Architecto earum odio voluptatem eos., America/Sao_Paulo, 12:17, 12:44, BRL, 230.53, 2467912, 688010, 26656474, 2025-12-28 22:51:19, 2025-12-28 22:51:19) returning "business_unit_id")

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
  29  tests/Unit/Services/TenantContextTest.php:42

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


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

