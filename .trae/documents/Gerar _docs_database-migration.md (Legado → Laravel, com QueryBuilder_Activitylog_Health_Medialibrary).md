## Objetivo
Criar `/docs/database-migration.md` detalhando:
- Todas as tabelas/colunas do legado a criar no novo projeto.
- Alterações nas tabelas existentes do Laravel (especialmente `users`).
- Renomeação de `professional_schedules` → `user_work_schedules` (horários por qualquer usuário).
- Integrações e orientações para:
  - `spatie/laravel-activitylog`
  - `spatie/laravel-health`
  - `laravel-medialibrary`
  - `spatie/laravel-query-builder`
- Observações e recomendações técnicas (multi-tenant, índices/uniques, auditoria e qualidade de dados).

## Conteúdo do arquivo
### 1. Visão Geral e Estratégia
- Fases de migração e critérios de aceite.

### 2. Tabelas novas (DDL resumido com colunas, PK, FKs, índices)
- Configuração/Multi-Tenant: `market_verticals`, `plans`, `modules`, `plan_modules`, `businesses`, `api_keys`.
- Unidades: `business_units`, `business_unit_hours`.
- Usuários e Associação: `memberships`, `user_patients`, `user_professionals`, `notification_settings`, `system_notifications`.
- Procedimentos: `service_categories`, `services`, `service_packages`, `service_package_items`.
- Financeiro: `sales`, `sale_items`, `transactions`.
- Agenda: `user_work_schedules` (nova), `professional_services`, `schedule_overrides`, `appointments`.
- Pacientes: `anamnesis_questions`, `anamnesis_question_scopes`, `anamnesis_answers`, `patient_feedbacks`.
- Integrações: `calendar_integrations`, `appointment_integrations`.
- Utilitários: `lookups`.
- Objetos BD: view `user_patient_business_stats`, função `get_patient_stats(...)`.

### 3. Adaptações de tabelas do Laravel
- `users` → PK UUID e colunas extras (full_name, cpf, phone, birth_date, avatar_url, last_login_at, is_active, force_clear_cache, auditoria); manter `email_verified_at` e `auth_user_id` nullable.
- Infra: manter `password_reset_tokens`, `sessions`, `jobs`, `job_batches`, `failed_jobs`, `migrations`, `cache`, `cache_locks`.

### 4. Renomeação de tabela
- `professional_schedules` → `user_work_schedules` (usar `user_id` UUID; unique `(business_id, business_unit_id, user_id, day_of_week, period_type)`).
- Impactos em consultas/relatórios e relacionamento com `appointments`/`schedule_overrides`.

### 5. Integrações com libs
- **Activitylog**: eventos de criação/atualização/exclusão nas tabelas críticas (sales/appointments/services/users), contexto de tenant (business_id) nas propriedades.
- **Health**: checks de banco (Neon), filas, storage e endpoints; guias de configuração.
- **Medialibrary**: anexos (avatar de usuário, imagens/logos de `businesses`), discos e scoping por tenant.
- **Query Builder**: filtros seguros com whitelist e scoping padrão por `business_id`/`business_unit_id`; exemplos para listagens (`services`, `appointments`).

### 6. Multi-tenant
- Mapeamento por tabela (conforme docs legados) e recomendações de índices/uniques.

### 7. Observações e Recomendações
- Consistência de chaves (UUIDs), cascatas/nulabilidade, soft delete/auditoria, nomenclatura, qualidade de dados e validações.

### 8. Plano de migração de dados (alto nível)
- Ordem de criação, carga, reconciliação de usuários (UUID/email/CPF), criação de memberships, port de domínio e validações (consultas fornecidas em `SEEDERS.md`).

## Próximo passo
Ao confirmar, criarei `/docs/database-migration.md` com todas as seções acima, consolidando os DDL do legado e as adaptações para Laravel e as 4 libs solicitadas.