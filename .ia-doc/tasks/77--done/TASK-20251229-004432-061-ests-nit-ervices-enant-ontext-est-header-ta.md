---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Services\TenantContextTest::header ta…
subtitle: Falha PHPUnit (QueryException)
description: Corrigir falha detectada automaticamente no suite completa do PHPUnit.
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Services\TenantContextTest::header ta…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Services\TenantContextTest::header ta…

**Corrigir o teste `Tests\Unit\Services\TenantContextTest::header ta…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Services\TenantContextTest`
- **Método**: `header ta…`
- **Erro Reportado**: `QueryException`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Services\TenantContextTest > header ta…  QueryException   
  SQLSTATE[23503]: Foreign key violation: 7 ERROR:  insert or update on table "business_units" violates foreign key constraint "business_units_business_id_foreign"
DETAIL:  Key (business_id)=(51) is not present in table "businesses". (Connection: pgsql, SQL: insert into "business_units" ("business_id", "name", "email", "phone", "address", "timezone", "opening_time", "closing_time", "currency", "tax_rate", "created_by", "updated_by", "deleted_by", "updated_at", "created_at") values (51, Iasmin Soares Filho, leia34@example.com, (13) 92086-3956, Nemo ipsa ut voluptatem., America/Sao_Paulo, 01:46, 22:55, BRL, 793.74, 511, 4919832, 5415, 2025-12-28 22:51:20, 2025-12-28 22:51:20) returning "business_unit_id")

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
  29  tests/Unit/Services/TenantContextTest.php:127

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
- Após as correções dos cards anteriores (059/060), o cenário deste card também passou automaticamente; não houve nova QueryException ou conflito de sessão/header.

### Ações principais
1. Reexecutei `php artisan test --filter=TenantContextTest` para confirmar (13 testes / 13 asserts em ~16s).
2. Registrei que nenhuma mudança adicional foi necessária antes de mover o card para done.

### Comandos executados
```bash
php artisan test --filter=TenantContextTest
```

### Resultado
- ✅ Teste continua verde; falha não se reproduz.

### Próximas ações
- Atualizar plano e Break Room com o status.
- Mover a task para `77--done/` e seguir para o próximo card em `55--new`.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

