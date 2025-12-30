---
type: task-feature
title: Task 20251229-004432 - Corrigir Tests\Unit\Services\BusinessUnitServiceTest::sync business unit…
subtitle: Falha PHPUnit (regressão horário de funcionamento)
description: Ajustar sincronização de horários no serviço e garantir que o teste unitário volte a passar.
author: AI-LUMINA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251229-004432 - Corrigir Tests\Unit\Services\BusinessUnitServiceTest::sync business unit…

# ✅ Task: Task 20251229-004432 - Corrigir Tests\Unit\Services\BusinessUnitServiceTest::sync business unit…

**Corrigir o teste `Tests\Unit\Services\BusinessUnitServiceTest::sync business unit…` que falhou durante a última execução completa do PHPUnit.**

> 🧠 **Plano dedicado**: [docs/80--analyses-wip/AI-LUMINA--PLAN-20251229-business-unit-service-sync-hours.md](../../80--analyses-wip/AI-LUMINA--PLAN-20251229-business-unit-service-sync-hours.md)

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `Tests\Unit\Services\BusinessUnitServiceTest`
- **Método**: `sync business unit…`
- **Erro Reportado**: ``
- **Log Completo**: [phpunit-full-20251228-1943.log](../../80--analyses-wip/phpunit-full-20251228-1943.log)

## 🧪 Log Bruto
```text
FAILED  Tests\Unit\Services\BusinessUnitServiceTest > sync business unit…    
  Failed asserting that two strings are equal.
  -'10:00'
  +'10:00:00'
  

  at tests/Unit/Services/BusinessUnitServiceTest.php:885
    881▕ 
    882▕         $unit->refresh();
    883▕         $day1Hours = $unit->businessUnitHours->where('day_of_week', 1);
    884▕         $this->assertCount(1, $day1Hours);
  ➜ 885▕         $this->assertEquals('10:00', $day1Hours->first()->opening_time);
    886▕     }
    887▕ 
    888▕     public function test_update_with_hours_handles_all_fields_update(): void
    889▕     {

  1   tests/Unit/Services/BusinessUnitServiceTest.php:885

  ────────────────────────────────────────────────────────────────────────────
```

## 🎯 Objetivos / Acceptance Criteria
- [x] Reproduzir a falha com `php artisan test --filter=BusinessUnitServiceTest::sync_business_unit_hours_handles_duplicate_days`.
- [x] Mapear diferença de formatação (string vs time) em `syncBusinessUnitHours`.
- [x] Ajustar serviço/factory para persistir horário exatamente como esperado pelo teste.
- [x] Confirmar que demais cenários da classe continuam verdes.
- [x] Documentar causa raiz e correção (task + plano + identidade).

## 🛠 Plano Operacional
1. **Reprodução dirigida** – rodar teste único para capturar diff real do valor salvo. ✅
2. **Diagnóstico** – revisar `BusinessUnitService::syncBusinessUnitHours` e factories para entender conversão para `time`. ✅
3. **Correção** – ajustar casting (accessors em `BusinessUnitHour`) garantindo formato `'HH:MM'`. ✅
4. **Validação** – rodar classe completa + trecho relevante da suíte para evitar regressões (`php artisan test --filter=BusinessUnitServiceTest`). ✅
5. **Documentação** – atualizar este arquivo, o plano e identidade com evidências/testes. ✅

## ✅ Resultados e Evidências
- Accessors `openingTime`/`closingTime` agora retornam apenas `HH:MM`, evitando diffs com segundos.
- `php artisan test --filter=BusinessUnitServiceTest::sync_business_unit_hours_handles_duplicate_days` reproduziu falha inicial.
- `php artisan test --filter=BusinessUnitServiceTest` após correção: **25 testes / 48 asserções passando** (24.78s).

## ❓ Observações
- Task gerada automaticamente pelo sweep de `phpunit-full-20251228-1943.log`.
- Foco em manter consistência de horas (strings sem segundos) para todo o fluxo de sincronização.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

