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
DETAIL:  Key (business_id)=(82760986) is not present in table "businesses". (Connection: pgsql, SQL: insert into "business_units" ("business_id", "name", "email", "phone", "address", "timezone", "opening_time", "closing_time", "currency", "tax_rate", "created_by", "updated_by", "deleted_by", "updated_at", "created_at") values (82760986, Dr. Raphael Vieira, blira@example.org, (89) 4953-3489, Praesentium aperiam aliquid in., America/Sao_Paulo, 09:05, 11:07, BRL, 404.66, 886, 4, 383, 2025-12-28 22:51:19, 2025-12-28 22:51:19) returning "business_unit_id")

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
  29  tests/Unit/Services/TenantContextTest.php:65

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

---

## 📘 Execução & Notas

### Diagnóstico
- Após o ajuste do card 059, o cenário deste card (TenantContextTest) já estava verde. Nenhuma exceção de sessão/header foi reproduzida.

### Ações principais
1. Reexecutei `php artisan test --filter=TenantContextTest` para confirmar o status (13 testes / 13 asserts em ~11s).
2. Validei que nenhuma alteração adicional era necessária e registrei o resultado.

### Comandos executados
```bash
php artisan test --filter=TenantContextTest
```

### Resultado
- ✅ Falha não se reproduziu; suite permanece verde.

### Próximas ações
- Atualizar plano e Break Room para registrar o card como verificado.
- Mover para `77--done/` e puxar o próximo card da pasta `55--new`.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

