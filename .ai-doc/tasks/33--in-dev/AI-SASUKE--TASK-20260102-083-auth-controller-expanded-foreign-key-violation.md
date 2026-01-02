---
type: task
title: Fix AuthControllerExpandedTest Foreign Key Violation
status: pending
agent: AI-SASUKE
author: Junio Vitorino
created: 2026-01-02 06:20:00 UTC-03:00
updated: 2026-01-02 06:20:00 UTC-03:00
---

# 🔄 Task: Fix AuthControllerExpandedTest Foreign Key Violation

**Corrigir o teste `Tests\Feature\Api\AuthControllerExpandedTest::to…` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: 2026-01-02 | 👤 **Assigned**: AI-SASUKE
>
> ![Status](https://img.shields.io/badge/Status-Pending-yellow?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Feature\Api\AuthControllerExpandedTest`
- **Método**: `to…`
- **Erro Reportado**: `QueryException`
- **Erro Específico**: Foreign key violation na tabela `business_units`
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Feature\Api\AuthControllerExpandedTest > to…  QueryException   
  SQLSTATE[23503]: Foreign key violation: 7 ERROR:  insert or update on table "business_units" violates foreign key constraint "business_units_business_id_foreign"
DETAIL:  Key (business_id)=(8792681) is not present in table "businesses". (Connection: pgsql, SQL: insert into "business_units" ("business_id", "name", "email", "phone", "address", "timezone", "opening_time", "closing_time", "currency", "tax_rate", "created_by", "updated_by", "deleted_by", "updated_at", "created_at") values (8792681, Sr. Maurício Sanches Lovato, perez.natal@example.com, (51) 4011-1912, Eligendi iure libero corrupti., America/Sao_Paulo, 02:53, 22:49, BRL, 794.26, 8058667, 60325053, 8, 2025-12-28 22:52:23, 2025-12-28 22:52:23) returning "business_unit_id")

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
    831▕ 
      [+28 vendor frames]
  29  tests/Feature/Api/AuthControllerExpandedTest.php:221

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

## 📋 Análise e Diagnóstico
**Status**: Pendente
**Data**: 2026-01-02 06:20 UTC-03:00

### Problema Identificado:
- **Foreign Key Violation**: O teste está tentando inserir um `business_unit` com `business_id=8792681`
- **Erro**: Este `business_id` não existe na tabela `businesses`
- **Local**: `tests/Feature/Api/AuthControllerExpandedTest.php:221`

### Possíveis Causas:
1. **Factory incorreto**: O factory está gerando um `business_id` que não existe
2. **Seed faltando**: O business não está sendo criado antes do business_unit
3. **Ordem incorreta**: O teste está criando business_unit sem garantir business existente

### Investigação Necessária:
1. ✅ **Verificar AuthControllerExpandedTest.php**
2. ✅ **Analisar factories de Business e BusinessUnit**
3. ✅ **Verificar ordem de criação no teste**

## ❓ Observações
- Task gerada automaticamente.
- Manter anotação de troubleshooting e solução ao mover para `33--in-dev`.

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2026-01-02 | 1.0.0 | AI-SASUKE | Movido do backlog para desenvolvimento |
