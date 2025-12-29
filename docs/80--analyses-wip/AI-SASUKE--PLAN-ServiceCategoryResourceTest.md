---
type: analysis-rfc
title: Plano - ServiceCategoryResourceTest
owner: AI-SASUKE
date: 2025-12-28
status: in-progress
related_task: docs/10--tasks/33--in-dev/AI-SASUKE--TASK-20251228-13-correcao--phpunit--ServiceCategoryResourceTest.md
---

## 🎯 Objetivo
Corrigir o `ServiceCategoryResourceTest` garantindo que o resource exponha exatamente a estrutura esperada (campos, tipos e formatações) sem regressões na API.

## ✅ Checklist
- [ ] Reproduzir a falha (`php artisan test --filter=ServiceCategoryResourceTest`)
- [ ] Verificar implementação atual do `ServiceCategoryResource`
- [ ] Ajustar resource/transformação para alinhar com a estrutura esperada (IDs, timestamps, campos opcionais)
- [ ] Atualizar/confirmar traduções ou casts necessários
- [ ] Rodar `php artisan test --filter=ServiceCategoryResourceTest`
- [ ] Atualizar task com resultados e próximos passos

## 🧠 Notas Rápidas
- Teste atual cobra campos `id`, `business_id`, `business_unit_id`, `market_vertical_id`, `name`, `image`, `color`, `icon`, `is_active`, `created_at`, `updated_at`, `deleted_at`.
- Verificar se o resource está usando `service_categorie_id` diretamente sem renomear para `id`.
- Confirmar formatação ISO8601 para timestamps e casting booleano de `is_active`.
