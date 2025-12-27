---
title: Migração de Banco de Dados
subtitle: Estratégias e padrões para evolução do esquema de dados
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Manual Técnico](README.md)

# 🗄️ Migração de Banco de Dados

## Visão Geral

A migração do banco de dados legado para a nova estrutura Laravel segue uma estratégia incremental e segura. Este documento detalha como as tabelas antigas são mapeadas, transformadas e migradas para o novo schema, garantindo integridade e suporte a multi-tenancy.

!!! warning "Atenção Crítica"
    Todas as migrações devem considerar o **Soft Delete** e o **Business ID** (Multi-tenancy) para evitar vazamento de dados entre clínicas.

## 🔗 Links Relacionados
*   [Padrões de Nomenclatura](00--nomenclatura.md) - Regras para nomes de tabelas e colunas.
*   [Lookups](00--lookups.md) - Tratamento de tabelas de domínio fixo.
*   [Arquitetura Backend](20--project-architecture-patterns/backend/README.md) - Uso de Migrations e Seeders no Laravel.

## Objetivo
- Replicar 100% da estrutura do banco do sistema legado no novo projeto Laravel, preservando multi-tenant por `business` e acrescentando melhorias de consistência.
- Documentar tabelas novas e adaptações nas tabelas já existentes no Laravel.
- Renomear a tabela de agendas para permitir horários a qualquer usuário.
- Orientar integrações com `spatie/laravel-activitylog`, `spatie/laravel-health`, `laravel-medialibrary` e `spatie/laravel-query-builder`.

## Estratégia de Migração
- Fase 1: Criar tabelas centrais e utilitários (market_verticals, plans, modules, plan_modules, lookups, businesses, business_units, business_unit_hours).
- Fase 2: Adaptar `users` para bigint auto-increment (padrão Laravel) e criar associação `memberships`; criar tabelas de usuários (patients/professionals) e notificações.
- Fase 3: Criar tabelas de procedimentos, financeiro, agendamento, integrações e pacientes.
- Fase 4: Renomear `professional_schedules` → `user_work_schedules` e atualizar consultas/relatórios.
- Fase 5: Validar com consultas de integridade e qualidade de dados.

## Tabelas Novas a Criar

Observação: todas as tabelas seguem padrão de auditoria quando existente (`created_at`, `created_by`, `updated_at`, `updated_by`, `deleted_at`, `deleted_by`). Índices e constraints foram resumidos a partir de `0000_baseline_schema.sql` e dos documentos do legado.

### Configuração/Multi-Tenant
- `market_verticals`
  - Colunas: `market_vertical_id` serial PK; `name` varchar(100) unique; `key` varchar(50) unique; `is_active` boolean; auditoria.
- `plans`
  - Colunas: `plan_id` serial PK; `name` unique; `description`; `price` numeric(10,2); `billing_cycle`; `is_active`; auditoria.
- `modules`
  - Colunas: `module_id` serial PK; `module_name` unique; `module_key` unique; `description`; auditoria (inclui soft delete).
- `plan_modules`
  - Colunas: `plan_id` int FK; `module_id` int FK; PK composta `(plan_id, module_id)`; `created_at`; `created_by`.
- `businesses`
  - Colunas: `business_id` serial PK; `market_vertical_id` FK; `name` unique; `plan_id` FK; `domain` unique (nullable); `slug` unique (nullable); `colors` json; `images` json; auditoria.
- `api_keys`
  - Colunas: `api_key_id` bigserial PK; `business_id` FK; `name`; `secret_hash`; `last_four` char(4); `scopes` text[]; `last_used_at`; `expires_at`; `revoked_at`; auditoria. Opcional: `key_uuid` uuid unique para identificação pública.

### Unidades
- `business_units`
  - Colunas: `business_unit_id` serial PK; `business_id` FK; `name`; `email` unique; `phone`; `address`; `timezone` default 'America/Sao_Paulo'; `opening_time`; `closing_time`; `currency` default 'BRL'; `tax_rate` numeric(5,2); auditoria.
- `business_unit_hours`
  - Colunas: `business_unit_hour_id` serial PK; `business_unit_id` FK; `day_of_week` int; `opening_time`; `closing_time`; `is_closed` boolean; `created_at`; `updated_at`.
  - Unique: `(business_unit_id, day_of_week)`.

### Usuários e Associação
  - Tabelas de papéis e permissões (legado):
    - `roles`: `role_id` bigserial PK; `role_name` varchar unique; `slug` varchar unique; `description`; auditoria.
    - `permissions`: `permission_id` bigserial PK; `permission_name` varchar unique; `slug` varchar unique; `description`; auditoria.
    - `role_permissions`: PK composta `(role_id, permission_id)`; auditoria.
  - `memberships`: `membership_id` bigserial PK; `user_id` bigint FK; `business_id` FK; `business_unit_id` FK nullable; `role_id` bigint FK; `status` varchar default 'active'; auditoria.
    - Unique: `(user_id, business_id)`.
  - `user_patients`: `user_patient_id` bigserial PK; `user_id` bigint unique FK; contatos, observações, origem, endereço; auditoria.
  - `user_professionals`: `user_professional_id` bigserial PK; `user_id` bigint unique FK; `bio`; `specialization`; `license_number`; auditoria.
  - `notification_settings`: `notification_setting_id` bigserial PK; `business_unit_id` unique FK; `business_id` notNull FK; `user_id` bigint; flags (`email_alerts`, `msg_alerts`, `appointment_reminders`, `marketing_emails`); auditoria.
  - `system_notifications`: `notification_id` bigserial PK; `business_id` notNull FK; `business_unit_id` FK nullable; `user_id` bigint notNull; `title`; `message`; `type` default 'info'; `status` default 'unread'; `category_lookup_id`/`subcategory_lookup_id` FK `lookups`; `read_at`; `related_entity_type`; `related_entity_id`; auditoria.

### Procedimentos
- `service_categories`
  - Colunas: `service_categorie_id` serial PK; `market_vertical_id` opt; `business_id` FK; `business_unit_id` FK; `name`; `is_active`; auditoria.
  - Delete: `business_unit_id` com `SET NULL` (recomendações abaixo).
- `services`
  - Colunas: `service_id` serial PK; `business_id` notNull FK; `business_unit_id` FK; `service_categorie_id` FK; `name`; `description`; `duration_minutes`; preços (`price`, `price_promotional`); sessões mín/max; recomendações (`pre_service_recommendations`, `post_service_recommendations`); flags (`is_active`, `is_package_only`); auditoria.
- `service_packages`
  - Colunas: `service_package_id` serial PK; `business_id` notNull FK; `business_unit_id` notNull FK; `name`; `description`; `total_price`; `discount_amount` default 0; `is_active` default true; auditoria.
- `service_package_items`
  - Colunas: `service_package_item_id` serial PK; `service_package_id` FK; `service_id` FK; `quantity` default 1; `unit_price` default 0; `discount_amount`; `total_price` default 0; auditoria.

### Financeiro
  - Colunas: `sale_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `user_patient_id` bigint FK; `total_amount`; `discount_amount` default 0; `final_amount`; `status`; `notes`; auditoria.
  - Colunas: `sale_item_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `sale_id` FK; `service_id` FK; `quantity` default 1; `unit_price`; `total_price`; auditoria.
  - Colunas: `transaction_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `sale_id` FK; `amount`; `payment_method`; `status` default 'Pending'; `transaction_date`; `external_payment_id`; auditoria.

### Agendamento
  - Colunas: `user_work_schedule_id` bigserial PK; `business_id` notNull FK; `business_unit_id` notNull FK; `user_id` bigint notNull FK; `day_of_week` int; `period_type` varchar(20) default 'morning'; `start_time` time; `end_time` time; auditoria.
  - Unique: `(business_id, business_unit_id, user_id, day_of_week, period_type)`.
  - Colunas: PK composta `(user_id bigint, service_id int)`; FKs para `users(id)` e `services(service_id)`; `created_at`; `created_by`.
  - Colunas: `schedule_override_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `user_id` bigint notNull FK; intervalo `start_time`/`end_time`; `reason`; `notes`; auditoria.
  - Observação: podemos considerar `user_id` opcional no futuro para exceções genéricas.
  - Colunas: `appointment_id` bigserial PK; `user_patient_id` bigint notNull FK; `business_id`/`business_unit_id` notNull FK; `user_id` bigint notNull FK; `service_id` notNull FK; `sale_item_id` FK; horários (`start_time`, `end_time`, `service_start_time`, `service_end_time`); `status` default 'Pending'; `source`; notas (`notes_private`, `notes_public`); auditoria.

### Pacientes
- `anamnesis_questions`
  - Colunas: `anamnesis_question_id` serial PK; `market_vertical_id`; `created_by_business_id`/`created_by_business_unit_id`; `question_text`; `question_type`; `options` json; `display_order` default 0; `is_required` default false; `is_active` default true; auditoria.
- `anamnesis_question_scopes`
  - Colunas: `scope_id` serial PK; `question_id` FK; `business_id` notNull FK; `business_unit_id` FK; overrides (`question_text_custom`, `options_custom`, `is_required_custom`); `display_order` default 0; `is_active` default true; auditoria básica.
  - Colunas: `anamnesis_answer_id` bigserial PK; `business_id` notNull FK; `user_patient_id` bigint notNull FK; `anamnesis_question_id` notNull FK; `answer_value`; auditoria.
  - Unique: `(user_patient_id, anamnesis_question_id)`.
  - Colunas: `patient_feedback_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `appointment_id` FK; `user_patient_id` bigint notNull FK; `rating` int; `comment`; auditoria.

### Integrações
  - Colunas: `calendar_integration_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `user_id` bigint; `integration_type`; `provider`; `access_token`; `refresh_token`; `token_expiry`; `calendar_id`; `last_sync_status`; `last_sync_error`; `is_active` default true; auditoria.
- `appointment_integrations`
  - Colunas: `appointment_integration_id` bigserial PK; `business_id`/`business_unit_id` notNull FK; `appointment_id` notNull FK; `calendar_integration_id` notNull FK; `external_event_id` notNull; `created_at`; `created_by`; `updated_at`; `updated_by`; `deleted_at`; `deleted_by`.
  - Unique: `(appointment_id, calendar_integration_id)`.

### Utilitários
- `lookups`
  - Colunas: `lookup_id` serial PK; `type` varchar(100); `value` varchar(100); `label` varchar(255); `display_order` int default 0; `is_active` boolean default true; `metadata` json; `color_hex` varchar(9); `created_at`; `updated_at`.
  - Unique: `(type, value)`; índice: `type`.

### Objetos de Banco
- View `user_patient_business_stats`: totais por paciente e negócio (consultas por `appointments` e `sales`).
- Função `get_patient_stats(INTEGER[], INTEGER)`: retorna estatísticas por paciente para um business.

## Adaptações de Tabelas do Laravel

`users` (padrão Laravel com bigint auto-increment)
  - PK: `id` bigserial.
  - Colunas novas: `full_name`, `cpf` unique, `phone`, `birth_date`, `avatar_url`, `last_login_at`, `is_active` boolean default true, `force_clear_cache` boolean, `created_by`, `updated_by`, `deleted_at`, `deleted_by`.
  - Colunas existentes a manter: `email` unique, `email_verified_at`.
  - Legado: `auth_user_id` uuid unique nullable (referência histórica ao Supabase Auth; não é PK).

- Infra (manter como está): `password_reset_tokens`, `sessions`, `jobs`, `job_batches`, `failed_jobs`, `migrations`, `cache`, `cache_locks`.

## Renomeação de Tabela (Agenda)

- `professional_schedules` → `user_work_schedules` (grafia corrigida)
  - Justificativa: permitir que **qualquer usuário** declare horários de trabalho; não só profissionais.
  - Mudanças principais:
    - Usar **apenas** `user_id` (bigint) como referência à tabela `users`.
    - Unique composto para evitar duplicidade por janela: `(business_id, business_unit_id, user_id, day_of_week, period_type)`.
    - Índice: `idx_user_work_schedules_user_id`.
  - Impactos:
    - Consultas/relatórios que liam `professional_schedules` devem apontar para `user_work_schedules`.
    - `appointments` e `schedule_overrides` mapeiam disponibilidade por `user_id` (bigint); quando necessário restringir a profissionais, validar o vínculo com `user_professionals`/`roles`.

## Multi-Tenant: Mapeamento e Regras

- Mapeamento por tabela:
  - Com `business_id` e `business_unit_id`: `services`, `service_packages`, `sales`, `sale_items`, `transactions`, `user_work_schedules`, `schedule_overrides`, `appointments`, `patient_feedbacks`, `calendar_integrations`, `appointment_integrations`, `system_notifications`, etc.
  - Com apenas `business_id`: `business_units`, `memberships`, `notification_settings` (além de `businesses`).
  - Globais: `market_verticals`, `plans`, `modules`, `plan_modules`, `lookups`, `users` (multi-tenant via `memberships`).
- Regras:
  - Sempre indexar `business_id`; indexar `business_unit_id` quando existir.
  - Evitar dados órfãos com FKs adequadas; usar `ON DELETE CASCADE` em vínculos que dependem diretamente do tenant (`services` → `businesses`), e `SET NULL` quando a entidade pode sobreviver (`service_categories.business_unit_id`).

## Integrações com Libs

### spatie/laravel-activitylog
- Uso recomendado:
  - Logar criação/atualização/exclusão em tabelas críticas: `users`, `services`, `sales`, `appointments`, `calendar_integrations`.
  - Incluir `business_id` atual nas `properties` do log para auditoria multi-tenant.
  - Exemplo de propriedades: `{ business_id, business_unit_id, actor_user_id, changes }`.
- Configurações:
  - Guardar logs no banco padrão; considerar retenção e pruning baseado em volume.

### spatie/laravel-health
- Checks sugeridos:
  - Banco (Neon) com `sslmode=require`.
  - Filas (se usadas) e storage.
  - Latência básica via HTTP.
- Dashboard interno: útil para ambientes de staging/produção com tenants.

### laravel-medialibrary
- Entidades com mídia:
  - `users` (avatar), `businesses` (logos/cores/imagens), possivelmente `services` (ilustrações).
- Considerações:
  - Discos (S3) com paths por tenant (`business_id`) para isolamento lógico.
  - Conversões de imagem (thumbs) e regras de acesso respeitando escopo do tenant.

### spatie/laravel-query-builder
- Padrão de listas:
  - Whitelist de filtros: ex. `business_id`, `business_unit_id`, `name`, `status`, datas.
  - Ordenações permitidas: ex. `created_at`, `updated_at`, `price`.
  - Scoping automático por tenant: sempre incluir `business_id` do contexto atual nos filtros.
- Benefícios: consistência e segurança contra filtros não permitidos.

## Observações e Recomendações

- Consistência de chaves
  - Padronizar `users` com bigint auto-increment; evitar mistura de tipos entre PK/FKs.
  - `professional_services`, `schedule_overrides` e `appointments` devem referenciar `users.id` (bigint) ou, quando necessário, `user_professionals.user_professional_id` (bigint).

- Cascatas e nulabilidade
  - `services.business_id` com `CASCADE` ao remover business (opcional, avaliar impacto); `business_unit_id` e `service_categorie_id` com `SET NULL` para preservar serviços/categorias globais.

- Soft delete e auditoria
  - Manter `deleted_at/deleted_by` e `created_by/updated_by` nas tabelas que já possuem.
  - Complementar com `activitylog` para trilhas mais ricas.

- Nomenclatura
  - Usar sufixo `_id` para chaves; nomes consistentes singular/plural; corrigir grafias (work schedules).

- Qualidade de dados
  - Validar email obrigatório em `users` e unicidade de CPF.
  - Verificar horários (`start_time <= end_time`) e status válidos.
  - Garantir integridade referencial com consultas auxiliares (vide SEEDERS.md).
  - Adaptar view `user_patient_business_stats` e função `get_patient_stats` para usar `users.id` (bigint) em vez de UUID.

## Plano de Migração de Dados (Alto Nível)

- Criação de estrutura:
  - Executar as DDL de centrais e utilitários; depois usuários e associação; depois domínio (procedimentos, financeiro, agendamento, integrações e pacientes).
- Migração de usuários:
  - Mapear usuários do legado para `users` (bigint PK). Reconciliar `email` e `cpf`. Popular `memberships` por `business_id`.
- Domínio:
  - Carregar `service_categories`, `services`, `service_packages` e itens. Migrar `sales`, `sale_items`, `transactions` e `appointments` conforme FKs.
- Agendas:
  - Migrar dados de `professional_schedules` para `user_work_schedules` (convertendo para `user_id` quando aplicável).
- Integrações:
  - Popular `calendar_integrations` e `appointment_integrations` garantindo chave única composta.
- Validações:
  - Executar consultas de integridade e qualidade de dados (conforme `SEEDERS.md`).

## Critérios de Aceite
- Documento cobre 100% das tabelas do legado e detalha adaptações necessárias nas tabelas do Laravel.
- Inclui renomeação de `professional_schedules` para `user_work_schedules` com rationale e impactos.
- Fornece orientações claras de integração para `activitylog`, `health`, `medialibrary` e `query-builder`.