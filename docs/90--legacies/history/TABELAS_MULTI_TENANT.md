---
title: Análise de Tabelas Multi-Tenant
subtitle: Tabelas Multi-Tenant Legadas
description: Análise das tabelas multi-tenant do sistema legado.
last_updated: 2025-01-XX
author: Sistema Clínica Team
status: deprecated
---
> 🏠 [Docs](../../README.md) > [Legacies](../README.md) > [History](../README.md) > Tabelas Multi-Tenant

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../../README.md) para navegar por toda a documentação do sistema.

> [!WARNING]
> **Documentação Histórica**: Este documento refere-se ao sistema legado e é mantido apenas para referência histórica.



## Tabelas com business_id E business_unit_id

1. **notification_settings** - ✅ business_id (notNull) + business_unit_id (nullable)
2. **system_notifications** - ✅ business_id (notNull) + business_unit_id (nullable)
3. **service_categories** - ✅ business_id (nullable) + business_unit_id (nullable)
4. **services** - ✅ business_id (notNull) + business_unit_id (nullable)
5. **service_packages** - ✅ business_id (notNull) + business_unit_id (notNull)
6. **sales** - ✅ business_id (notNull) + business_unit_id (notNull)
7. **sale_items** - ✅ business_id (notNull) + business_unit_id (notNull)
8. **transactions** - ✅ business_id (notNull) + business_unit_id (notNull)
9. **professional_schedules** - ✅ business_id (notNull) + business_unit_id (notNull)
10. **schedule_overrides** - ✅ business_id (notNull) + business_unit_id (notNull)
11. **appointments** - ✅ business_id (notNull) + business_unit_id (notNull)
12. **anamnesis_questions** - ✅ business_id (nullable) + business_unit_id (nullable)
13. **anamnesis_answers** - ✅ business_id (notNull) + business_unit_id (notNull)
14. **patient_feedbacks** - ✅ business_id (notNull) + business_unit_id (notNull)
15. **calendar_integrations** - ✅ business_id (notNull) + business_unit_id (notNull)
16. **appointment_integrations** - ✅ business_id (notNull) + business_unit_id (notNull)

## Tabelas com APENAS business_id

1. **business_units** - ✅ business_id (notNull)
2. **memberships** - ✅ business_id (notNull)

## Tabelas com APENAS business_unit_id

1. **business_unit_hours** - ✅ business_unit_id (notNull)

## Tabelas SEM filtros multi-tenant (globais/compartilhadas)

1. **businesses** - Tabela raiz
2. **market_verticals** - Global
3. **plans** - Global
4. **modules** - Global
5. **plan_modules** - Global
6. **users** - Global (usuários podem pertencer a múltiplos businesses via memberships)
7. **roles** - Global
8. **permissions** - Global
9. **role_permissions** - Global
10. **user_patients** - Relação user-patient, filtrado via appointments
11. **user_professionals** - Relação user-professional, filtrado via appointments
12. **professional_services** - Relação professional-service
13. **service_package_items** - Relação package-item, já filtrado via service_packages
14. **lookups** - Dados globais/configuração

## REGRAS DE FILTRO AUTOMÁTICO

### Prioridade de Filtro:
1. Se tabela tem `business_id` → SEMPRE filtrar por business_id do usuário logado
2. Se tabela tem `business_unit_id` → filtrar se fornecido nos params ou contexto
3. Se ambos existem → filtrar por ambos quando aplicável

### Exceções:
- Tabelas globais não devem ser filtradas
- `users` não é filtrado (multi-tenant via memberships)
- Tabelas de relacionamento N:N podem não precisar de filtro direto
