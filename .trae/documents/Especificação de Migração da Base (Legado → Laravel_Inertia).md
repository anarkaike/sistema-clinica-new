## Objetivo
- Gerar `/docs/database-migration.md` com: (1) tabelas/colunas novas a criar; (2) alterações nas tabelas já existentes do Laravel; (3) adaptações para usar `spatie/laravel-permission` com suporte a multi-tenant (teams → `business_id`).
- Incluir observações e recomendações técnicas.

## Fontes analisadas
- `DATABASE_ERD.md`, `TABELAS_MULTI_TENANT.md`, `0000_baseline_schema.sql`, `0001_baseline_rls.sql`, `0003_database_objects.sql`, `SEEDERS.md`.

## Decisões de arquitetura
- **PK de usuários**: adotar UUID como chave primária em `users` (compatível com legado).
- **Autenticação**: migrar de Supabase Auth para Laravel/Auth; manter `users.auth_user_id` apenas como referência histórica (nullable) enquanto os logins passam a usar Laravel.
- **Multi-tenant**: manter `businesses` e `business_units` como raiz e aplicar `business_id`/`business_unit_id` conforme `TABELAS_MULTI_TENANT.md`.
- **Permissões**: usar `spatie/laravel-permission` com **teams** habilitado e `team_id` mapeado para `business_id`:
  - Tabelas Spatie: `roles`, `permissions`, `role_has_permissions`, `model_has_roles`, `model_has_permissions` (com coluna `team_id` → `business_id`).
  - Substituir o pivô legado `role_permissions` por `role_has_permissions` do Spatie.
  - `memberships` continua existindo como vínculo usuário×empresa, mas a atribuição de papéis/permissions por empresa passa a ser feita via Spatie (model_has_roles/model_has_permissions com `team_id`).

## Conteúdo do `/docs/database-migration.md`
1. **Estratégia de migração**
   - Fases: criação de tabelas base, adaptação de `users`, criação de tabelas de domínio, habilitação Spatie (teams), carga inicial e reconciliação.
2. **Tabelas novas a criar (DDL resumido com colunas)**
   - Configuração: `market_verticals`, `plans`, `modules`, `plan_modules`, `businesses`, `api_keys`.
   - Unidades: `business_units`, `business_unit_hours`.
   - Usuários: `memberships`, `user_patients`, `user_professionals`, `notification_settings`, `system_notifications`.
   - Procedimentos: `service_categories`, `services`, `service_packages`, `service_package_items`.
   - Financeiro: `sales`, `sale_items`, `transactions`.
   - Agenda: `professional_schedules`, `professional_services`, `schedule_overrides`, `appointments`.
   - Pacientes: `anamnesis_questions`, `anamnesis_question_scopes`, `anamnesis_answers`, `patient_feedbacks`.
   - Integrações: `calendar_integrations`, `appointment_integrations`.
   - Utilitários: `lookups`.
   - Objetos BD: view `user_patient_business_stats`, função `get_patient_stats(...)`.
3. **Adaptações das tabelas do Laravel**
   - `users`:
     - Trocar PK para UUID.
     - Adicionar colunas: `full_name`, `cpf` (unique), `phone`, `birth_date`, `avatar_url`, `last_login_at`, `is_active` (default true), `force_clear_cache` (boolean), campos de auditoria (`created_by`, `updated_by`, `deleted_at`, `deleted_by`).
     - Manter `email_verified_at`, `email` unique.
     - Manter `auth_user_id` (nullable) como referência ao histórico Supabase.
   - `password_reset_tokens`, `sessions`, `jobs`, `job_batches`, `failed_jobs`: manter.
4. **Spatie Permission (com teams)**
   - Habilitar teams no config; `team_id` será `business_id`.
   - Tabelas e colunas (Spatie):
     - `roles` (nome/slug, guard_name, timestamps) – pode coexistir com as colunas e índices do legado; se houver colisão, documentar rename ou migração.
     - `permissions` (nome/slug, guard_name, timestamps).
     - `role_has_permissions` (role_id, permission_id).
     - `model_has_roles` (role_id, model_id (UUID), model_type, team_id (business_id)).
     - `model_has_permissions` (permission_id, model_id, model_type, team_id).
   - **Migração de dados**: mapear `roles` e `permissions` do legado para a estrutura Spatie; substituir `role_permissions` por `role_has_permissions`.
   - **Atribuição por empresa**: para cada `membership`, gerar linhas em `model_has_roles` com `team_id = business_id`.
5. **Regras multi-tenant**
   - Listar por tabela onde `business_id`/`business_unit_id` são obrigatórios/opcionais.
   - Recomendações de índices (ex.: `idx_*_business_id`, uniques compostas).
6. **Observações e recomendações**
   - **Consistência de chaves**: em `professional_schedules`, há uso misto de `user_professional_id` (int) e `user_id` (uuid); propor unificar para UUID vinculado a `users.user_id` e manter `user_professionals.user_professional_id` apenas como registro de perfil.
   - **Cascades**: onde usar `ON DELETE CASCADE` vs `SET NULL` (ex.: `service_categories` → `business_unit_id` `SET NULL`).
   - **Soft delete/auditoria**: padronizar `deleted_at/deleted_by` e `created_by/updated_by` nas tabelas com esses campos.
   - **RLS Supabase**: não replicar; usar policy de escopo de tenant no app (middleware/guards) e validações de payload.
   - **Nomenclatura**: padronizar sufixos `_id`, singular vs plural.
7. **Plano de migração de dados (alto nível)**
   - Criar estrutura; migrar usuários (UUIDs, emails únicos), criar memberships por business, portar procedimentos/categorias, vendas/itens/transações, agendas/appointments.
   - Popular Spatie (roles/perms e model_has_roles com team_id).
   - Scripts de validação (queries de integridade referencial). 

## Critérios de Aceite
- O `.md` lista 100% das tabelas/colunas do legado, mapeia diffs nas tabelas do Laravel e especifica a adoção do Spatie com teams.
- Observações e recomendações claras para decisões de implementação.

## Próximo passo
- Gerar o arquivo `/docs/database-migration.md` com o conteúdo completo e, se necessário, arquivos auxiliares em `/docs` para separar DDL e rationale.

Confirma que posso criar agora o `/docs/database-migration.md` com todas as seções acima (incluindo o modelo Spatie com teams)?