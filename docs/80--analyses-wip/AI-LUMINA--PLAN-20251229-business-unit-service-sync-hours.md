---
type: analysis-rfc
title: Plano - AI-LUMINA - BusinessUnitService::sync hours
description: Diagnosticar e corrigir a falha no teste de horários duplicados do BusinessUnitService.
author: AI-LUMINA
updated: 2025-12-29 05:36
status: done
---

## 🎯 Objetivo
Garantir que `BusinessUnitService::syncBusinessUnitHours` persista os horários no formato esperado (`HH:MM`) e que o teste `sync business unit hours handles duplicate days` volte a passar sem quebrar cenários correlatos.

## 📚 Contexto
- Falha ocorreu ao sincronizar horários duplicados: valor salvo retorna `10:00:00`, enquanto o teste espera `10:00`.
- Coluna `business_unit_hours.opening_time` é do tipo `time`, o que adiciona segundos automaticamente.
- Precisamos alinhar o formato retornado pelos modelos/serviço para refletir apenas horas e minutos.

## 📋 Checklist de Execução
- [x] Reproduzir falha com `php artisan test --filter=BusinessUnitServiceTest::sync_business_unit_hours_handles_duplicate_days`.
- [x] Identificar ponto que adiciona segundos (service vs. model casting).
- [x] Ajustar formatação dos horários mantendo compatibilidade (ex.: accessor ou casting dedicado).
- [x] Reexecutar o teste específico + `BusinessUnitServiceTest` completo.
- [x] Atualizar documentação (task + identidade + este plano) com causa raiz e validações.

## 🛠 Estratégia
1. Rodar o teste isolado para confirmar cenário atual e capturar dados.
2. Conferir `BusinessUnitHour` (casts/accessors) e `BusinessUnitService` para decidir melhor ponto de formatação.
3. Implementar accessor formatador (`H:i`) para `opening_time`/`closing_time`, evitando alterar flows futuros.
4. Validar através dos testes relevantes e revisar se outros usos dependem do formato com segundos.
5. Documentar evidências e preparar encerramento do protocolo em `docs/10--tasks`.

## 📎 Referências
- `tests/Unit/Services/BusinessUnitServiceTest.php`
- `app/Services/BusinessUnitService.php`
- `app/Models/BusinessUnitHour.php`

## ✅ Evidências & Notas
- `php artisan test --filter=BusinessUnitServiceTest::sync_business_unit_hours_handles_duplicate_days` – reproduziu diff `'10:00'` vs `'10:00:00'`.
- Accessors `openingTime`/`closingTime` criados em `BusinessUnitHour` para retornar apenas `HH:MM`.
- `php artisan test --filter=BusinessUnitServiceTest` – 25 testes / 48 asserções passando (tempo 24.78s).
